import { expect, test } from '@playwright/test';
import en from '@/app/frontend_admin/admin_accommodation/accommodation_properties/locales/admin_accommodation_properties_en.json';
import hi from '@/app/frontend_admin/admin_accommodation/accommodation_properties/locales/admin_accommodation_properties_hi.json';

// Dedicated, disposable local browser host. Never navigate to deployed or production routes.
const harnessURL=process.env.PROPERTIES_HARNESS_URL;
function localURL(value:string|undefined):string {
  if(!value)throw new Error('Set PROPERTIES_HARNESS_URL to the isolated local harness');
  const url=new URL(value);
  if(!['http:','https:'].includes(url.protocol)||!['localhost','127.0.0.1','[::1]'].includes(url.hostname)||url.username||url.password)throw new Error('Loopback harness only');
  return url.href;
}
test.beforeEach(async({page})=>{
  await page.goto(localURL(harnessURL));
  await expect(page.getByRole('heading',{name:'Sunrise PG'})).toBeVisible();
});
test('directory fixture cards, quota and disabled actions',async({page})=>{
  await expect(page.getByRole('heading',{name:'Moonlight PG'})).toBeVisible();
  await expect(page.getByText('Properties used / limit: 2 / 5')).toBeVisible();
  await expect(page.getByText('Beds used / limit: 15 / 500')).toBeVisible();
  await expect(page.getByRole('button',{name:en.addProperty,exact:true})).toBeDisabled();
  const card=page.locator('article').filter({has:page.getByRole('heading',{name:'Sunrise PG'})});
  await expect(card.getByRole('progressbar')).toHaveAttribute('aria-valuenow','70');
  for(const name of [en.detail,en.dashboard,en.edit,en.suspend,en.archive])await expect(card.getByRole('button',{name,exact:true})).toBeDisabled();
});
for(const [scenario,message] of [['EMPTY_DATA','No property records'],['SERVER_500_ERROR','Unable to load property'],['UNAUTHORIZED_401','Session expired'],['FORBIDDEN_403','Access restricted']] as const){
  test(`scenario ${scenario}`,async({page})=>{
    await page.getByLabel('Scenario',{exact:true}).selectOption(scenario);
    await expect(page.getByRole('heading',{name:message})).toBeVisible();
    await expect(page.getByRole('heading',{name:'Sunrise PG'})).toHaveCount(0);
    if(scenario==='SERVER_500_ERROR'){
      await page.getByRole('button',{name:'Retry',exact:true}).click();
      await expect(page.getByRole('heading',{name:message})).toBeVisible();
      await page.getByLabel('Scenario',{exact:true}).selectOption('ACTIVE_RECORDS');
      await expect(page.getByRole('heading',{name:'Sunrise PG'})).toBeVisible();
    }
  });
}
test('loading to real delayed timeout',async({page})=>{
  test.setTimeout(35000);
  await page.getByLabel('Scenario',{exact:true}).selectOption('NETWORK_TIMEOUT');
  await expect(page.getByRole('heading',{name:'Loading properties'})).toBeVisible();
  await expect(page.getByRole('heading',{name:'Request timed out'})).toBeVisible({timeout:22000});
  await expect(page.getByRole('button',{name:'Retry'})).toBeEnabled();
});
test('detail isolation and localized labels',async({page})=>{
  await page.getByLabel('View',{exact:true}).selectOption('detail');
  await expect(page.getByRole('heading',{name:'Property overview'})).toBeVisible();
  await page.getByLabel('Fixture property',{exact:true}).selectOption('fixture-property-b');
  await expect(page.getByRole('heading',{name:'Moonlight PG'})).toBeVisible();
  await expect(page.getByRole('heading',{name:'Sunrise PG'})).toHaveCount(0);
  await page.getByLabel('Language',{exact:true}).selectOption('hi');
  await expect(page.getByRole('heading',{name:'संपत्ति अवलोकन'})).toBeVisible();
});
test('creation wizard: validation, estimate, amenity, photo draft, reset',async({page})=>{
  await page.getByRole('button',{name:en.draftCreate}).click();
  await page.getByRole('button',{name:'Next',exact:true}).click();
  await expect(page.getByRole('alert')).toBeVisible();
  await page.getByLabel('Property name *',{exact:true}).fill('Local test PG');
  await page.getByRole('button',{name:'Next',exact:true}).click();
  await page.getByLabel('Complete address *',{exact:true}).fill('Test address');
  await page.getByLabel('City *',{exact:true}).fill('Test city');
  await page.getByLabel('Pincode *',{exact:true}).fill('123456');
  await page.getByRole('button',{name:'Next',exact:true}).click();
  await page.getByLabel('Single rooms',{exact:true}).fill('1');
  await page.getByLabel('Double sharing rooms',{exact:true}).fill('2');
  await page.getByLabel('Triple sharing rooms',{exact:true}).fill('3');
  await expect(page.getByText(/Rooms: 6 · Beds: 14/)).toBeVisible();
  await page.getByRole('button',{name:'Next',exact:true}).click();
  await page.getByRole('checkbox',{name:'Wifi',exact:true}).uncheck();
  await page.getByRole('button',{name:'Next',exact:true}).click();
  await page.getByLabel('Photo URLs (comma separated)',{exact:true}).fill('javascript:bad');
  await page.getByRole('button',{name:'Validate local draft',exact:true}).click();
  await expect(page.getByLabel('Photo URLs (comma separated)',{exact:true})).toHaveAttribute('aria-invalid','true');
  await page.getByLabel('Photo URLs (comma separated)',{exact:true}).fill('https://photo.test.invalid/example');
  await page.getByRole('button',{name:'Validate local draft',exact:true}).click();
  await expect(page.getByText('Local draft validation passed. Nothing has been saved.')).toBeVisible();
  await expect(page.getByRole('button',{name:'Create property — unavailable',exact:true})).toBeDisabled();
  await page.getByRole('button',{name:'Discard draft',exact:true}).click();
  await page.getByRole('button',{name:'Discard',exact:true}).click();
  await expect(page.getByLabel('Property name *',{exact:true})).toHaveValue('');
});
test('information local edit, redaction, validation and discard',async({page})=>{
  await page.getByLabel('View',{exact:true}).selectOption('information');
  await page.getByRole('button',{name:en.editDraft}).click();
  await expect(page.getByLabel(en.contactPhone,{exact:true})).toHaveValue('');
  await page.getByLabel(en.name,{exact:true}).fill('');
  await page.getByRole('button',{name:en.validate}).click();
  await expect(page.getByLabel(en.name,{exact:true})).toHaveAttribute('aria-invalid','true');
  await page.getByLabel(en.name,{exact:true}).fill('Local test PG');
  await page.getByRole('button',{name:en.validate}).click();
  await expect(page.getByText(en.validated)).toBeVisible();
  for(const name of [en.save,en.logo,en.changeAgreement,en.downloadAgreement])await expect(page.getByRole('button',{name,exact:true})).toBeDisabled();
  await page.getByRole('button',{name:en.cancel}).click();await page.getByRole('button',{name:en.discard,exact:true}).click();
  await expect(page.getByRole('button',{name:en.editDraft})).toBeVisible();
});
test('pricing unknown, invalid and signed draft',async({page})=>{
  await page.getByLabel('View',{exact:true}).selectOption('pricing');
  await expect(page.getByText(en.pricingUnknown)).toBeVisible();
  await page.getByRole('button',{name:en.addRuleDraft}).click();
  await page.getByRole('button',{name:en.validate}).click();await expect(page.getByRole('alert')).toBeVisible();
  await page.getByLabel(en.ruleName,{exact:true}).fill('Local rule');
  await page.getByLabel(en.startMonth,{exact:true}).fill('11');
  await page.getByLabel(en.endMonth,{exact:true}).fill('2');
  await page.getByLabel(en.adjustmentValue,{exact:true}).fill('-5');
  await page.getByRole('button',{name:en.validate}).click();await expect(page.getByText(en.validated)).toBeVisible();
  await expect(page.getByRole('button',{name:en.addRule})).toBeDisabled();
});
for(const width of [320,375,425,768,1024,1440,1920]){
  test(`directory no horizontal overflow at ${width}px, Hindi and dark theme`,async({page})=>{
    await page.setViewportSize({width,height:900});
    await page.getByLabel('Theme',{exact:true}).selectOption('dark');
    await expect(page.locator('html')).toHaveClass(/\bdark\b/);
    await page.getByLabel('Language',{exact:true}).selectOption('hi');
    await expect(page.getByRole('heading',{name:hi.directory,exact:true})).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
  });
}
