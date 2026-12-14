import { test as base } from '@playwright/test';
import { TradingPage } from '../pages/TradingPage';
export const test = base.extend<{trading:TradingPage}>({
 trading: async ({page},use) => {
  base.skip(process.env.DEMO_TRADING_CONFIRMED !== 'true' || !process.env.DEMO_BASE_URL || !process.env.DEMO_USERNAME || !process.env.DEMO_PASSWORD,
   'Requires verified demo-only account and validated selectors');
  const trading = new TradingPage(page);
  await trading.login();
  await use(trading);
 }
});
export {expect} from '@playwright/test';
