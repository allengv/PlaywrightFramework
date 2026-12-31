import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { LandingPageLocator } from '../locators/LandingPageLocator';

export class LandingPage extends BasePage {
  readonly page: Page;

  constructor(page: Page) {
    super(page);
    this.page = page;

  }

}