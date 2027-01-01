import { expect } from '@playwright/test';
import { test } from './fixtures/fixtures';
import { billingAddressData } from '../TestData/BillingAddressData';
import { CartPageLocator } from '../locators/CartPageLocator';
import { LandingPageLocator } from '../locators/LandingPageLocator';


test('POM: login and buy', async ({pages, registeredUser }) => {
  await pages.loginPage.launchDemoSite();
  await pages.loginPage.login(registeredUser.email, registeredUser.password);
  await expect(pages.landingPage.getLocator(LandingPageLocator.ACCOUNT_LINK)).toHaveText(registeredUser.email);

  await pages.productsPage.openApparelAndShoes();
  
  await pages.productPage.openBlueJeans();
  await pages.productPage.addBlueJeansToCart('1');
  await expect(pages.productPage.cartNotification()).toBeVisible();
  await pages.productPage.openCart();

  await expect(pages.cartPage.getLocator(CartPageLocator.PRODUCT_NAME).first()).toBeVisible();
  await pages.cartPage.setCartQuantity('1');
  await pages.cartPage.beginCheckout();
  await pages.billingPage.fillBillingAddress(registeredUser, {
    ...billingAddressData,
    firstName: registeredUser.firstName,
    lastName: registeredUser.lastName,
    email: registeredUser.email,
  });
  await pages.billingPage.continueCheckoutSteps(5);
  await pages.billingPage.confirmOrder();
  await expect(pages.orderConfirmationPage.orderCompletedLocator).toBeVisible();
});