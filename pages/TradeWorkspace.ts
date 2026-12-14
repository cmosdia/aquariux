import { Page, expect } from '@playwright/test';
// Text observed in screenshot; accessible roles and DOM remain unverified.
export class TradeWorkspace {
 constructor(readonly page: Page) {}
 async assertDemo() {
  await expect(this.page.getByText('DEMO',{exact:true})).toBeVisible();
 }
 async open() {
  await this.page.goto('/web/trade');
  await this.assertDemo();
 }
 async tab(name:'Open Positions'|'Pending Orders'|'Positions History'|'Orders & Deals') {
  await this.page.getByText(new RegExp('^'+name.replace('&','&')+'(?: \\([0-9]+\\))?$')).click();
 }
 async assertTradePanel() {
  for(const label of ['Order Type','Volume','Fill Policy','Stop Loss','Take Profit']) {
   await expect(this.page.getByText(label,{exact:true}).first()).toBeVisible();
  }
 }
 async marketClosed() {
  return this.page.getByText('MARKET CLOSED',{exact:true}).isVisible();
 }
}
