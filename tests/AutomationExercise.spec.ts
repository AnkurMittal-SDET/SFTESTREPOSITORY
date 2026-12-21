import { test, expect } from '@playwright/test';
import {LogIn} from '../pages/LoginAutomation';

test('test', async ({ page }) => {
    const Login =new LogIn (page);
    const url = process.env.Test_Login_url!;
    const username = process.env.Test_UserName!;
    const Password = process.env.Test_Password!;

  await page.goto(url);
  await page.getByRole('button', { name: 'Consent' }).click();
  await page.getByRole('link', { name: ' Signup / Login' }).click();

  await Login.enterdetails(username,Password);

  
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: ' Logout' }).click();
});