import { defineConfig } from '@playwright/test';
import 'dotenv/config';
export default defineConfig({
 testDir: './tests', fullyParallel: false, workers: 1, retries: 0,
 timeout: 60000, expect: { timeout: 15000 },
 reporter: [['list'], ['html', {open:'never'}]],
 use: { baseURL: process.env.DEMO_BASE_URL, browserName:'chromium',
 trace:'retain-on-failure', screenshot:'only-on-failure', video:'retain-on-failure' }
});
