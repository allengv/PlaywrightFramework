import { expect } from '@playwright/test';
import { test } from './fixtures/fixtures';

const expectedLinks = [
    '/books',
    '/computers',
    '/electronics',
    '/apparel-shoes',
    '/digital-downloads',
    '/jewelry',
    '/gift-cards'
  ]

  
test('verify the seven main navigation links', async ({ page, pages }) => {

  await pages.loginPage.launchDemoSite();

  const links = await pages.loginPage.getAllMainNavigationLinks();

  expect(await Promise.all(links.map(link => link.getAttribute('href')))).toEqual(expectedLinks);

});