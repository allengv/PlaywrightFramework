import { test } from './fixtures/fixtures';
import { expect } from '@playwright/test';

import { LoginPageLocator } from '../locators/LoginPageLocator';

test('POM: guest cannot vote in the poll', async ({ page, pages }) => {
    await pages.loginPage.launchDemoSite();
    await pages.loginPage.acceptAlert();
    await pages.loginPage.clickVote();
    await pages.loginPage.getAnswer(2).check();
    await pages.loginPage.clickVote();
    await expect(pages.loginPage.getLocator(LoginPageLocator.VOTE_ERROR_MESSAGE)).toContainText('Only registered users can vote.');
    await expect(pages.loginPage.getLocator(LoginPageLocator.VOTE_ERROR_MESSAGE)).toBeVisible();
    await expect(pages.loginPage.getLocator(LoginPageLocator.VOTE_ERROR_MESSAGE)).toBeHidden({ timeout: 10_000 });
});