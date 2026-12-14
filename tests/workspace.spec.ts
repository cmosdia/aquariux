import { test, expect } from '@playwright/test';
import { TradeWorkspace } from '../pages/TradeWorkspace';
test.use({storageState: process.env.DEMO_STORAGE_STATE || undefined});
test('demo workspace exposes trade controls and records',async ({page})=>{
 test.skip(!process.env.DEMO_BASE_URL || !process.env.DEMO_STORAGE_STATE,'Requires authenticated demo storage state');
 const workspace=new TradeWorkspace(page);
 await workspace.open();
 await workspace.assertTradePanel();
 for(const tab of ['Open Positions','Pending Orders','Positions History','Orders & Deals'] as const) await workspace.tab(tab);
});
test('market closure is reported without placing an order',async ({page})=>{
 test.skip(!process.env.DEMO_BASE_URL || !process.env.DEMO_STORAGE_STATE,'Requires authenticated demo storage state');
 const workspace=new TradeWorkspace(page);
 await workspace.open();
 test.skip(!(await workspace.marketClosed()),'Market is not closed');
 await expect(page.getByText('MARKET CLOSED',{exact:true})).toBeVisible();
});
