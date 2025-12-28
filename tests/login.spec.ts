import { expect, test } from '@playwright/test';
import LoginPage from '../pages/login.page';
import HomePage from '../pages/home.page';
import { LoginData } from '../datas/login.data';
import { LoginMessages } from '../messages/login.messages';

test.describe('Login Tests', () => {

  test('Login with Valid Credentials', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    await homePage.open();
    await homePage.clickLoginButton();
    await loginPage.login(LoginData.validUser.username, LoginData.validUser.password);
  });

  test('Login with Invalid Credentials', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    await homePage.open();
    await homePage.clickLoginButton();
    await loginPage.login(LoginData.invalidUser.username, LoginData.invalidUser.password);
    await expect(loginPage.errorTitle).toHaveText(LoginMessages.tr.errorTitle);
    await expect(loginPage.errorText).toContainText(LoginMessages.tr.errorText);
  });
});