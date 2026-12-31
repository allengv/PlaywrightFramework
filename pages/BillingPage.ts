import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import type { User } from '../Types/User';
import { BillingPageLocator } from '../locators/BillingPageLocator';



export class BillingPage extends BasePage {
    readonly page: Page;
    readonly billingAddressFirstName: Locator;
    readonly billingAddressLastName: Locator;
    readonly billingAddressEmail: Locator;
    readonly billingAddressCountry: Locator;
    readonly billingAddressState: Locator;
    readonly billingAddressCity: Locator;
    readonly billingAddressAddress1: Locator;
    readonly billingAddressZip: Locator;
    readonly billingAddressPhone: Locator;

    constructor(page: Page) {
        super(page);
        console.log('Initializing BillingPage');
        this.page = page;
        this.billingAddressFirstName= this.page.locator(BillingPageLocator.FIRST_NAME);
        this.billingAddressLastName= this.page.locator(BillingPageLocator.LAST_NAME);
        this.billingAddressEmail= this.page.locator(BillingPageLocator.EMAIL);
        this.billingAddressCountry= this.page.locator(BillingPageLocator.COUNTRY);
        this.billingAddressState= this.page.locator(BillingPageLocator.STATE);
        this.billingAddressCity= this.page.locator(BillingPageLocator.CITY);
        this.billingAddressAddress1= this.page.locator(BillingPageLocator.ADDRESS_1);
        this.billingAddressZip= this.page.locator(BillingPageLocator.ZIP);
        this.billingAddressPhone= this.page.locator(BillingPageLocator.PHONE);
    }


    async fillBillingAddress(user: User): Promise<void> {
    await this.billingAddressFirstName.fill(user.firstName);
    await this.billingAddressLastName.fill(user.lastName);
    await this.billingAddressEmail.fill(user.email);
    await this.billingAddressCountry.selectOption('Canada');
    await this.billingAddressState.selectOption('Ontario');
    await this.billingAddressCity.fill('Toronto');
    await this.billingAddressAddress1.fill('123 Main St');
    await this.billingAddressZip.fill('M1A 2B3');
    await this.billingAddressPhone.fill('1234567890');
  }

  async continueCheckoutSteps(count: number): Promise<void> {
    for (let index = 0; index < count; index++) {
      await this.page.locator(BillingPageLocator.CONTINUE).nth(index).click();
    }
  }

  async confirmOrder(): Promise<void> {
    await this.page.locator(BillingPageLocator.CONFIRM).click();
  }
}