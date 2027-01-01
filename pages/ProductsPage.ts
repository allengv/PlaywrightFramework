import type { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { ProductsPageLocator } from '../locators/ProductsPageLocator';
import { step } from '../Utils/step';

export class ProductsPage extends BasePage {
  readonly page: Page;

  constructor(page: Page) {
    super(page);
    this.page = page;
  }

    
  @step
  async openApparelAndShoes(): Promise<void> {
    await this.page.locator(ProductsPageLocator.APPAREL_AND_SHOES).first().click();
  }

  
}
