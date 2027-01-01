import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { ProductPageLocator } from '../locators/ProductPageLocator';
import { step } from '../Utils/step';

export class ProductPage extends BasePage {
    readonly page: Page;

    constructor(page: Page) {
        super(page);
        this.page = page;
    }


    @step
    async openBlueJeans(): Promise<void> {
        await this.page.locator(ProductPageLocator.BLUE_JEANS).last().click();
    }


    @step
    async addBlueJeansToCart(quantity: string): Promise<void> {
        await this.page.locator(ProductPageLocator.BLUE_JEANS_QUANTITY).fill(quantity);
        await this.page.locator(ProductPageLocator.ADD_BLUE_JEANS_TO_CART).click();
    }

    cartNotification(): Locator {
        return this.page.locator(ProductPageLocator.CART_NOTIFICATION);
    }

    @step
    async openCart(): Promise<void> {
        await this.page.locator(ProductPageLocator.CART_LABEL).first().click();
    }

}

