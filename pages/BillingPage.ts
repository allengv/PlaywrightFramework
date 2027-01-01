import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import type { User } from '../Types/User';
import type { BillingAddress } from '../Types/BillingAddress';
import { BillingPageLocator } from '../locators/BillingPageLocator';
import { step } from '../Utils/step';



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


    @step
    async fillBillingAddress(user: User, address: BillingAddress): Promise<void> {
    await this.billingAddressFirstName.fill(user.firstName);
    await this.billingAddressLastName.fill(user.lastName);
    await this.billingAddressEmail.fill(user.email);
    await this.billingAddressCountry.selectOption(address.country);
    await this.billingAddressState.selectOption(address.state);
    await this.billingAddressCity.fill(address.city);
    await this.billingAddressAddress1.fill(address.address1);
    await this.billingAddressZip.fill(address.zip);
    await this.billingAddressPhone.fill(address.phone);
  }

  @step
  async continueCheckoutSteps(count: number): Promise<void> {
    for (let index = 0; index < count; index++) {
      await this.page.locator(BillingPageLocator.CONTINUE).nth(index).click();
    }
  }

  @step
  async confirmOrder(): Promise<void> {
    await this.page.locator(BillingPageLocator.CONFIRM).click();
  }
}