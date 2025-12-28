import { Page, Locator } from '@playwright/test';
import BasePage from './base.page';

export default class LoginPage extends BasePage {
  private emailInput: Locator;
  private passwordInput: Locator;
  private submitLoginButton: Locator;
  private loginErrorTitle: Locator;
  private loginErrorText: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('#txtUserName');
    this.passwordInput = page.locator('//input[@type="password"]');
    this.submitLoginButton = page.locator('#btnLogin');
    this.loginErrorTitle = page.locator('//div[@data-test-id="inline-alert-label"]');
    this.loginErrorText = page.locator('//div[@data-test-id="inline-alert-sub-text"]');
  }

  async login(username: string, password: string) {
    await this.fill(this.emailInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.submitLoginButton);
  }

  get errorTitle() {
    return this.loginErrorTitle;
  }

  get errorText() {
    return this.loginErrorText;
  }
}