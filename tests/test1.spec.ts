
import { expect } from '@playwright/test';
import { test } from './fixtures/fixtures';
import { CartPageLocator } from '../locators/CartPageLocator';
import { RegistrationField } from '../Enums/RegistrationField';

test('POM: resolve locator strings for assertions', async ({ page, pages }) => {
  await page.setContent('<span class="product-name">First</span><span class="product-name">Second</span>');
  const productNames = pages.cartPage.getLocator(CartPageLocator.PRODUCT_NAME);
  await expect(productNames).toHaveCount(2);
  await expect(productNames.first()).toHaveText('First');
});

test('POM: verify registration form controls', async ({ page, pages }) => {
  await pages.registrationPage.openRegistrationPage();
  await expect(pages.registrationPage.heading()).toBeVisible();
  await expect(pages.registrationPage.form()).toBeVisible();
  await expect(pages.registrationPage.verificationToken()).toHaveValue(/\S+/);
  await expect(pages.registrationPage.genderOption('M')).toBeVisible();
  await expect(pages.registrationPage.genderOption('F')).toBeVisible();
  for (const field of Object.values(RegistrationField)) {
    await expect(pages.registrationPage.field(field)).toBeVisible();
  }
});