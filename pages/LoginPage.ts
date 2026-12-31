import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { LoginPageLocator } from '../locators/LoginPageLocator';

export class LoginPage extends BasePage{
 readonly page: Page;
  constructor(page: Page) {
    super(page);
    this.page = page;

  }

  async login(email: string, password: string): Promise<void> {
    await this.page.locator(LoginPageLocator.LOGIN_BUTTON).click();
    await this.page.locator(LoginPageLocator.EMAIL_INPUT).fill(email);
    await this.page.locator(LoginPageLocator.PASSWORD_INPUT).fill(password);
    await this.page.locator(LoginPageLocator.LOGIN_SUBMIT).click();
  }

  getAnswer(id: number): Locator {
    return this.page.locator(LoginPageLocator.pollAnswer(id));
  }

  async clickVote(): Promise<void> {
    await this.page.locator(LoginPageLocator.VOTE_BUTTON).click();
  }



}