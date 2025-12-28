import { expect, Locator, Page } from '@playwright/test';

export default class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async open(path = '/') {
    await this.page.goto(path);
  }

  async click(element: Locator | string) {
    if (typeof element === 'string') {
      await this.page.locator(element).click();
    } else {
      await element.click();
    }
  }

  async fill(element: Locator | string, value: string) {
    if (typeof element === 'string') {
      await this.page.fill(element, value);
    } else {
      await element.fill(value);
    }
  }
}