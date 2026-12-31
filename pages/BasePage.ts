import type { Page } from '@playwright/test';
import type { Locator } from '@playwright/test';
import { BasePageLocator } from '../locators/BasePageLocator';



export class BasePage {
  readonly page: Page;
  readonly mainNavigationLinks: Locator;

  constructor(page: Page) {
    console.log('Initializing BasePage');
    this.page = page;
    this.mainNavigationLinks = this.page.locator(BasePageLocator.MAIN_NAVIGATION_LINKS);
  }

  getLocator(selector: string): Locator {
    return this.page.locator(selector);
  }


  async acceptAlert(): Promise<void> {
    this.page.once('dialog', (dialog) => dialog.accept());
  }

  async launchDemoSite(): Promise<void> {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
  }

  mainNavigationLink(index: number): Locator {
    return this.mainNavigationLinks.nth(index);
  }

  async getAllMainNavigationLinks(): Promise<Locator[]> {
    return this.mainNavigationLinks.all();
  }


  async mainNavigationHref(index: number): Promise<string | null> {
    return this.mainNavigationLink(index).getAttribute('href');
  }

  async openNavLink(index: number): Promise<void> {
    await this.mainNavigationLink(index).click();
  }

  getFooterLinks(): Promise<string[]> {
    return this.page.locator(BasePageLocator.FOOTER_LINKS).evaluateAll((anchors) =>
      anchors.map((anchor) => (anchor as HTMLAnchorElement).href),
    );
  }
}
