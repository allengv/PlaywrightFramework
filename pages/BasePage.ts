import type { Page } from '@playwright/test';
import type { Locator } from '@playwright/test';
import { BasePageLocator } from '../locators/BasePageLocator';
import { step } from '../Utils/step';



export class BasePage {
  readonly page: Page;
  readonly mainNavigationLinks: Locator;

  constructor(page: Page) {
    this.page = page;
    this.mainNavigationLinks = this.page.locator(BasePageLocator.MAIN_NAVIGATION_LINKS);
  }

  getLocator(selector: string): Locator {
    return this.page.locator(selector);
  }


  @step
  async acceptAlert(): Promise<void> {
    this.page.once('dialog', (dialog) => dialog.accept());
  }

  @step
  async launchDemoSite(): Promise<void> {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
  }

  mainNavigationLink(index: number): Locator {
    return this.mainNavigationLinks.nth(index);
  }

  @step
  async getAllMainNavigationLinks(): Promise<Locator[]> {
    return this.mainNavigationLinks.all();
  }


  @step
  async mainNavigationHref(index: number): Promise<string | null> {
    return this.mainNavigationLink(index).getAttribute('href');
  }

  @step
  async openNavLink(index: number): Promise<void> {
    await this.mainNavigationLink(index).click();
  }

  @step
  getFooterLinks(): Promise<string[]> {
    return this.page.locator(BasePageLocator.FOOTER_LINKS).evaluateAll((anchors) =>
      anchors.map((anchor) => (anchor as HTMLAnchorElement).href),
    );
  }
}
