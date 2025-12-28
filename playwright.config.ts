import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 80 * 1000,
  retries: 1,

  use: {
    baseURL: process.env.BASE_URL || 'https://www.test.com',

    headless: false,           
    viewport: null,            
    ignoreHTTPSErrors: true,
    screenshot: 'only-on-failure',

    launchOptions: {
      args: ['--start-maximized'], 
    },
  },

  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
});