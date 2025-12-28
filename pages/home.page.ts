import { Page, Locator } from '@playwright/test';
import BasePage from './base.page';

export default class HomePage extends BasePage {
  private topLoginButton: Locator;
  private mainLoginButton: Locator;
  private title: Locator;

  constructor(page: Page) {
    super(page);

    this.title = this.page.locator('h1');
    this.topLoginButton = this.page.locator('#myAccount');
    this.mainLoginButton = this.page.locator('#login');
  }

  async clickLoginButton() {
    await this.topLoginButton.hover();
    await this.click(this.mainLoginButton);
  }
}
