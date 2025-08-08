import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    browserName: 'chromium',
    headless: true, // false = voir le navigateur
    viewport: { width: 1280, height: 720 },
    baseURL: 'https://www.lambdatest.com/selenium-playground',
  },
  reporter: [['list'], ['html']], // liste + rapport HTML
});
