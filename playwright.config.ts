import { defineConfig } from '@playwright/test';
import { LT_USERNAME, LT_ACCESS_KEY } from './lambdatest.config';

export default defineConfig({
  timeout: 60000,
  use: {
    baseURL: 'https://www.lambdatest.com/selenium-playground/',
  },
  projects: [
    {
      name: 'Chrome-LT',
      use: {
        browserName: 'chromium',
        connectOptions: {
          wsEndpoint: `wss://${LT_USERNAME}:${LT_ACCESS_KEY}@cdp.lambdatest.com/playwright?capabilities=` + encodeURIComponent(JSON.stringify({
            browserName: 'Chrome',
            browserVersion: 'latest',
            platform: 'Windows 10',
            build: 'Playwright TS Build',
            name: 'Simple Form Demo Test',
            resolution: '1280x720',
            network: true,
            visual: true,
            console: true,
            video: true,
            terminal: true,
          })),
        },
      },
    },
  ],
  reporter: [['html', { outputFolder: 'playwright-report' }]],
});
