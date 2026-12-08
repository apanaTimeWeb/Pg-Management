/** Run with a disposable, explicitly configured loopback host (not either production route).
 * Existing playwright.config.ts excludes the mirrored tree. Use a separate approved runner config
 * selecting this file, and PF006_HARNESS_URL pointing at the isolated host mounting the harness
 * with startOwnerDashboardOverviewBrowserTransport + test aliases. Never point at a live PG host.
 * No credentials, session storage seeding or authorization bypass. A missing host is a SKIP, not PASS.
 */
import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
const configured = process.env.PF006_HARNESS_URL;
const url = configured ? new URL(configured) : null;
if (url && (!['http:','https:'].includes(url.protocol) || !['localhost','127.0.0.1','[::1]'].includes(url.hostname) || url.username || url.password || url.pathname.startsWith('/frontend_'))) throw new Error('PF006 requires an isolated loopback host');
test.skip(!url, 'PF006_HARNESS_URL and disposable browser host not configured');
const source = (page: Page) => page.getByTestId('owner-dashboard-source');
const ready = (page: Page) => expect(source(page).getByRole('heading',{name:'Business Health'})).toBeVisible();
const choose = (page: Page,label: string,value: string) => page.getByLabel(label,{exact:true}).selectOption(value);
test.beforeEach(async ({page}) => {
  await page.goto(url!.href);
  await expect(page.getByTestId('owner-dashboard-pf006-harness')).toBeVisible(); await ready(page);
});
test('original operational cards, real chart canvases, local property selection and link', async ({page}) => {
  await expect(source(page).getByText('₹-56,500',{exact:true})).toBeVisible();
  await expect(source(page).getByText('7 / 10 Beds',{exact:true})).toBeVisible();
  await expect(source(page).locator('.apexcharts-canvas')).toHaveCount(2);
  await choose(page,'Select property for operational metrics','fixture-owner-pg-a2');
  await expect(source(page).getByText('3 / 5 Beds',{exact:true})).toBeVisible();
  await expect(source(page).getByRole('link',{name:'Add Student'})).toHaveAttribute('href','/frontend_owner/students/all');
});
test('original executive sample disclosure, context and navigation hrefs',async({page})=>{
  await choose(page,'Dashboard experience','executive');
  await expect(source(page).getByRole('heading',{name:'All Properties'})).toBeVisible();
  await expect(source(page).getByText(/legacy sample data, not live business records/)).toBeVisible();
  await expect(source(page).getByRole('link')).toHaveCount(7);
  await choose(page,'Executive property','fixture-owner-pg-a2');
  await expect(source(page).getByRole('heading',{name:'Fixture PG A2'})).toBeVisible();
});
test('scope transition drops previous source data and restores owned property', async({page})=>{
  await choose(page,'Select property for operational metrics','fixture-owner-pg-a2'); await choose(page,'Fixture scope','b');
  await expect(source(page).getByText('All clear!')).toBeVisible();
  await expect(source(page).getByText('₹3,700',{exact:true})).toBeVisible();
  await expect(page.getByText('₹-56,500',{exact:true})).toHaveCount(0);
  await expect(page.getByLabel('Select property for operational metrics')).toHaveValue('fixture-owner-pg-b1');
});
test('empty state uses existing corrected route', async({page})=>{
  await choose(page,'Fixture scenario','EMPTY_DATA');
  await expect(source(page).getByRole('heading',{name:'Welcome to SmartPG!'})).toBeVisible();
  await expect(source(page).getByRole('link',{name:/Create your first PG/})).toHaveAttribute('href','/frontend_owner/owner_properties/owner_create');
});
for(const [scenario,message] of [['SERVER_500_ERROR','Fixture dashboard unavailable'],['UNAUTHORIZED_401','Fixture session unauthorized'],['FORBIDDEN_403','Fixture access forbidden']] as const) {
  test(`${scenario}: restriction/error, retry and recovery`,async({page})=>{
    await choose(page,'Fixture scenario',scenario); await expect(page.getByRole('alert')).toContainText(message);
    await expect(source(page)).toHaveCount(0); await page.getByRole('button',{name:'Retry fixture request'}).click();
    await expect(page.getByRole('alert')).toContainText(message); await choose(page,'Fixture scenario','ACTIVE_RECORDS'); await ready(page);
  });
}
test('delayed timeout and recovery',async({page})=>{
  test.setTimeout(35000); await choose(page,'Fixture scenario','NETWORK_TIMEOUT');
  await expect(page.getByRole('status')).toContainText('Loading fixture');
  await expect(page.getByRole('alert')).toContainText('Fixture request timed out',{timeout:20000});
  await choose(page,'Fixture scenario','ACTIVE_RECORDS'); await ready(page);
});
test('cancel in-flight timeout and switch scope',async({page})=>{
  test.setTimeout(35000); await choose(page,'Fixture scenario','NETWORK_TIMEOUT');
  await expect(page.getByRole('status')).toContainText('Loading fixture');
  await choose(page,'Fixture scope','b'); await choose(page,'Fixture scenario','ACTIVE_RECORDS');
  await expect(source(page).getByText('All clear!')).toBeVisible({timeout:20000});
});
test('catalog preview, theme control and keyboard-accessible property selector',async({page})=>{
  await choose(page,'Catalog language','hi'); await expect(page.getByTestId('owner-dashboard-catalog')).toHaveAttribute('lang','hi');
  await choose(page,'Fixture theme','dark'); await expect(page.getByTestId('owner-dashboard-pf006-harness')).toHaveClass(/dark/);
  const selector=page.getByLabel('Select property for operational metrics'); await selector.focus(); await expect(selector).toBeFocused();
  await selector.press('ArrowDown'); await expect(selector).toHaveValue('fixture-owner-pg-a2');
  await expect(source(page).getByText('3 / 5 Beds',{exact:true})).toBeVisible();
});
for(const width of [320,375,425,768,1024,1440,1920]) {
  test(`both original experiences do not overflow at ${width}px`,async({page})=>{
    await page.setViewportSize({width,height:900});
    await expect(source(page).locator('.apexcharts-canvas')).toHaveCount(2);
    const noOverflow = () => expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth+1)).toBe(true);
    await noOverflow(); await choose(page,'Dashboard experience','executive');
    await expect(source(page).getByRole('heading',{name:'All Properties'})).toBeVisible(); await noOverflow();
  });
}
