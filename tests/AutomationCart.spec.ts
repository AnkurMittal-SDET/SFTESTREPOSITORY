import { test, expect } from '@playwright/test';
import {LogIn} from '../pages/LoginAutomation';

test('test', async ({ page }) => {
   
    const Login =new LogIn (page);
    //await page.route('**/*googleads*', route => route.abort());
    const url = process.env.Test_Login_url!;
    const username = process.env.Test_UserName!;
    const Password = process.env.Test_Password!;

  await page.goto(url);
  await page.getByRole('button', { name: 'Consent' }).click();
  await page.getByRole('link', { name: ' Signup / Login' }).click();

  await Login.enterdetails(username,Password);

  
  await page.getByRole('button', { name: 'Login' }).click();
   await page.getByRole('link', { name: ' Products' }).click();
  await page.goto('https://automationexercise.com/products');
  await page.getByText('Add to cart').first().click();
  await expect(page.getByRole('button', { name: 'Continue Shopping' })).toBeVisible();
  await page.getByRole('button', { name: 'Continue Shopping' }).click();
  await page.getByText('Add to cart').nth(2).click();
  await expect(page.getByRole('button', { name: 'Continue Shopping' })).toBeVisible();
  await page.getByRole('button', { name: 'Continue Shopping' }).click();
  await page.getByRole('link', { name: ' Cart' }).click();
  await expect(page.getByText('Proceed To Checkout')).toBeVisible();
  await page.getByText('Proceed To Checkout').click();
  await page.getByRole('link', { name: 'Place Order' }).click();
  await page.locator('input[name="name_on_card"]').click();
  await page.locator('input[name="name_on_card"]').fill('AM');
  await page.locator('input[name="card_number"]').click();
  await page.locator('input[name="card_number"]').fill('123432142314231');
  await page.getByRole('textbox', { name: 'ex.' }).click();
  await page.getByRole('textbox', { name: 'ex.' }).fill('1525');
  await page.getByRole('textbox', { name: 'MM' }).click();
  await page.getByRole('textbox', { name: 'MM' }).fill('6');
  await page.getByRole('textbox', { name: 'YYYY' }).click();
  await page.getByRole('textbox', { name: 'YYYY' }).fill('2040');
  await page.getByRole('button', { name: 'Pay and Confirm Order' }).click();
  await expect(page.getByRole('link', { name: 'Continue' })).toBeVisible();
  await page.getByRole('link', { name: 'Continue' }).click();
 // await page.locator('iframe[name="aswift_2"]').contentFrame().getByRole('button', { name: 'Close ad' }).click();
  await page.getByRole('link', { name: ' Logout' }).click();
});