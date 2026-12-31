import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { CartPageLocator } from '../locators/CartPageLocator';


export class CartPage extends BasePage {
    readonly page: Page;

    constructor(page: Page) {
        super(page);
        this.page = page;

    }

    async setCartQuantity(quantity: string): Promise<void> {
        const quantityInput = this.page.locator(CartPageLocator.QUANTITY);
        if (await quantityInput.getAttribute('value') !== quantity) {
            await quantityInput.fill(quantity);
            await this.page.locator(CartPageLocator.UPDATE_BUTTON).click();
        }
    }

      async beginCheckout(): Promise<void> {
        await this.page.locator(CartPageLocator.TERMS_OF_SERVICE_CHECKBOX).check();
        await this.page.locator(CartPageLocator.CHECKOUT_BUTTON).click();
      }
}