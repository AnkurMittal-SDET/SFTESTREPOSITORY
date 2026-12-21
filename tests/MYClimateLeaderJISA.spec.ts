import { test, expect } from '@playwright/test';
import {PersonalInfo} from '../pages/forms_data';
import dotenv from 'dotenv';
import path from 'path';
dotenv.config();
//import AxeBuilder from '@axe-core/playwright';



test('test', async ({ page }) => {
  const PInfo =new PersonalInfo (page);
  const ScotFriendlyurl = process.env.ScotFriendly_url!;
/*const result = dotenv.config({ path: path.resolve(process.cwd(), '.env') }); -- Print the valuses in console
console.log('Dotenv error:', result.error);
console.log('Dotenv parsed:', result.parsed);
console.log('Current working dir:', process.cwd());*/


await page.goto(ScotFriendlyurl);
await PInfo.AcCookies();
await PInfo.MYClimateLeaderJISA();
await PInfo.Invest();
await PInfo.Nbutton();
await PInfo.enterdetails();
await PInfo.Nbutton();
await PInfo.EnterParentDetails();
await PInfo.DetailsConfirm();
await PInfo.Nbutton();
await PInfo.BankDetails();
await PInfo.Nbutton();
//await PInfo.Fund();
await PInfo.Nbutton();
await PInfo.SkipTheStep();
await PInfo.DeclarationPage();

});