import { expect } from '@playwright/test';
import { test } from './fixtures/fixtures';
import { checkFooterLinks } from '../APIUtils/APIs';


test('POM: check footer link responses', async ({ page, pages,  request }) => {
  test.setTimeout(120_000);
  await pages.loginPage.launchDemoSite();
  const links = await pages.loginPage.getFooterLinks();
  expect(links.length).toBeGreaterThan(0);
  await page.close();
  const failures = await checkFooterLinks(request, links);
  expect(failures.length).toBeLessThan(5);
});
