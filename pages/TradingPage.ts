import { Page, expect } from '@playwright/test';
// Provisional accessible names: verify against the actual demo DOM before use.
export class TradingPage {
 constructor(readonly page: Page) {}
 async login() {
  await this.page.goto('/');
  await this.page.getByLabel('Email').fill(process.env.DEMO_USERNAME!);
  await this.page.getByLabel('Password').fill(process.env.DEMO_PASSWORD!);
  await this.page.getByRole('button',{name:'Login',exact:true}).click();
  await expect(this.page.getByRole('button',{name:'New Order',exact:true})).toBeVisible();
 }
 async openOrder(symbol:string, volume:string) {
  await this.page.getByRole('button',{name:'New Order',exact:true}).click();
  await this.page.getByLabel('Symbol',{exact:true}).fill(symbol);
  await this.page.getByLabel('Volume',{exact:true}).fill(volume);
 }
 async submit(side:'Buy'|'Sell') {
  await this.page.getByRole('button',{name:side,exact:true}).click();
  await expect(this.page.getByRole('status')).toContainText(/success|executed|placed/i);
 }
}
