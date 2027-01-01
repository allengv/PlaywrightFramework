import { expect, test, type Page } from '@playwright/test';
import { registerTest } from './fixtures';

const baseUrl = "https://demowebshop.tricentis.com";

test('Verify Nav Bar', async ({page})=>{
  await page.goto(baseUrl);
  await page.locator(".header-menu").waitFor();
  const links = await page.locator(".header-menu > .top-menu > li > a").all();
  console.log(`Found ${links.length} links in the nav bar`);
  for (const link of links) {
    await link.click();
    await expect(page).toHaveURL(`${baseUrl}${await link.getAttribute('href')}`);
    await page.waitForTimeout(2000);
  }
})

registerTest('Login and buy', async ({page, registeredUser})=>{
  await page.goto(baseUrl);
  await page.locator(".ico-login").click();
  await page.locator("#Email").fill(registeredUser.email);
  await page.locator("#Password").fill(registeredUser.password);
  await page.locator("[value='Log in']").click();
  await page.locator('[href="/apparel-shoes"]').first().click();
  await page.locator('[href="/blue-jeans"]').last().click();
  await page.locator("#addtocart_36_EnteredQuantity").clear();
  await page.locator("#addtocart_36_EnteredQuantity").fill("1");
  await page.locator("#add-to-cart-button-36").click();
  await expect(page.locator("#bar-notification")).toBeVisible();
  await page.locator(".cart-label").first().click();
  await expect(page.locator(".product-name").first()).toBeVisible();
  const quantity = await page.locator('.qty-input').getAttribute("value");
  if (quantity !== "1"){
    await page.locator('.qty-input').clear();
    await page.locator('.qty-input').fill("1");
    await page.locator("[name='updatecart']").click();
  }
  await page.locator("#termsofservice").click();
  await page.locator("#checkout").click();
  await page.locator("#BillingNewAddress_FirstName").fill(registeredUser.firstName);
  await page.locator("#BillingNewAddress_LastName").fill(registeredUser.lastName);
  await page.locator("#BillingNewAddress_Email").fill(registeredUser.email);
  await page.locator("#BillingNewAddress_CountryId").selectOption("Canada");
  await page.locator("#BillingNewAddress_StateProvinceId").selectOption("Ontario");
  await page.locator("#BillingNewAddress_City").fill("Toronto");
  await page.locator("#BillingNewAddress_Address1").fill("123 Main St");
  await page.locator("#BillingNewAddress_ZipPostalCode").fill("M1A 2B3");
  await page.locator("#BillingNewAddress_PhoneNumber").fill("1234567890");
  for (let i = 0; i < 5; i++){
    await page.locator("[value='Continue']").nth(i).click();
  }
  await page.locator("[value='Confirm']").click();
  await expect(page.locator(".order-completed")).toBeVisible();
})
