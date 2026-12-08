import { expect, test } from '@playwright/test';
// External isolated localhost preview, never a production route or deployed fixture endpoint.
const preview = process.env.DASHBOARD_HARNESS_URL;
const app = process.env.DASHBOARD_APP_URL;
const widths = [320,375,425,768,1024,1440,1920];
test.describe('Dashboard isolated browser harness', () => {
  test.skip(!preview, 'Requires disposable localhost harness; see features §20.');
  test.beforeEach(async ({page}) => { const url = new URL(preview!); expect(['localhost','127.0.0.1','[::1]']).toContain(url.hostname); await page.goto(url.href); await expect(page.getByText('Isolated test fixtures only — no authenticated session')).toBeVisible(); });
  test('both views, property scope, Hindi, disabled navigation', async ({page}) => {
    await expect(page.getByText('Admission & student pipeline')).toBeVisible();
    await expect(page.getByRole('button',{name:/New admission/})).toBeDisabled();
    await page.getByLabel('Property scope').selectOption('property:fixture-property-1');
    await expect(page.getByText(/Test Property A ·/)).toBeVisible();
    await page.getByRole('button',{name:'Executive summary'}).click();
    await expect(page.getByText('Expense breakdown',{exact:true})).toBeVisible();
    await page.getByLabel('Property scope').selectOption('property:fixture-property-2');
    await expect(page.getByText(/Test Property B ·/)).toBeVisible();
    await page.getByLabel('Property scope').selectOption('all');
    await expect(page.getByText('Operational view',{exact:true})).toBeVisible();
    await page.getByLabel('Test language').selectOption('hi');
    await expect(page.locator('[lang="hi"]')).toBeVisible();
  });
  for (const [scenario,title] of [['EMPTY_DATA','No dashboard records'],['SERVER_500_ERROR','Unable to load dashboard'],['UNAUTHORIZED_401','Session expired'],['FORBIDDEN_403','Access restricted']] as const) {
    test(scenario, async ({page}) => {
      await expect(page.getByText('Active students',{exact:true})).toBeVisible();
      await page.getByLabel('Test scenario').selectOption(scenario);
      await expect(page.getByText(title,{exact:true})).toBeVisible();
      await expect(page.getByText('Active students',{exact:true})).toHaveCount(0);
      if(scenario==='SERVER_500_ERROR') { await page.getByRole('button',{name:'Try again'}).click(); await expect(page.getByText(title,{exact:true})).toBeVisible(); }
      await page.getByLabel('Test scenario').selectOption('ACTIVE_RECORDS'); await expect(page.getByText('Active students',{exact:true})).toBeVisible();
    });
  }
  test('timeout is delayed and exposes retry', async ({page}) => {
    test.setTimeout(45000); await expect(page.getByText('Active students',{exact:true})).toBeVisible();
    await page.getByLabel('Test scenario').selectOption('NETWORK_TIMEOUT');
    await expect(page.getByRole('status').filter({hasText:'Loading dashboard'})).toBeAttached();
    await expect(page.getByText('Request timed out',{exact:true})).toBeVisible({timeout:23000});
    await expect(page.getByRole('button',{name:'Try again'})).toBeVisible();
  });
  for (const width of widths) test(`responsive ${width}px EN/HI`, async ({page}) => {
    await page.setViewportSize({width,height:900}); await expect(page.getByText('Active students',{exact:true})).toBeVisible();
    for(const locale of ['en','hi']) { await page.getByLabel('Test language').selectOption(locale); await page.locator(`[lang="${locale}"]`).waitFor();
      expect(await page.evaluate(()=>document.documentElement.scrollWidth <= window.innerWidth)).toBe(true); }
    await page.getByLabel('Test language').selectOption('en'); await page.getByRole('button',{name:'Executive summary'}).click();
    await expect(page.getByText('Expense breakdown',{exact:true})).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
});
test('actual staged app route never exposes fixture or business metrics without verified session', async ({page}) => {
  test.skip(!app,'Requires staged Next host; never use production.');
  const origin = new URL(app!); expect(['localhost','127.0.0.1','[::1]']).toContain(origin.hostname);
  const response = await page.goto(new URL('/frontend_admin/admin_dashboard/dashboard_overview',origin).href);
  expect([200,404]).toContain(response?.status()); // Next streaming notFound may return 200.
  await expect(page.getByText('Active students',{exact:true})).toHaveCount(0);
  await expect(page.getByText('Test Property A',{exact:true})).toHaveCount(0);
  await expect(page.getByText('Isolated test fixtures only — no authenticated session')).toHaveCount(0);
  await expect(page.getByText(/unavailable|not found|404/i).first()).toBeVisible();
});
