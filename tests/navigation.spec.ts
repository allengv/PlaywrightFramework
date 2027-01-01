import { expect } from '@playwright/test';
import { test } from './fixtures/fixtures';
import { expectedNavigationLinks } from '../TestData/NavigationData';

  
test('verify the seven main navigation links', async ({ pages }) => {

  await pages.loginPage.launchDemoSite();

  const links = await pages.loginPage.getAllMainNavigationLinks();

  expect(await Promise.all(links.map(link => link.getAttribute('href')))).toEqual(expectedNavigationLinks);

});