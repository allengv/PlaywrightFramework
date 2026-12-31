import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { OrderConfirmationPageLocator } from '../locators/OrderConfirmationPageLocator';

export class OrderConfirmationPage extends BasePage {
  readonly page: Page;
  readonly orderCompletedLocator: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.orderCompletedLocator = this.page.locator(OrderConfirmationPageLocator.ORDER_COMPLETED);
  }

  orderCompleted(): Locator {
    return this.orderCompletedLocator;
  }
}