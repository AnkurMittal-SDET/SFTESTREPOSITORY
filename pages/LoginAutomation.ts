import {Page, Locator, expect} from '@playwright/test';

export class LogIn{
    
readonly page: Page;
readonly EmailAddress: Locator;
readonly Password: Locator;


constructor (page:Page){

 this.page=page;
 this.EmailAddress = page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address');
 this.Password = page.getByRole('textbox', { name: 'Password' });
}

async enterdetails(EmailAddress:string,Password:string)
{
    //await this.FirstName.click();
    //await this.page.pause();
    await this.EmailAddress.click();
    await this.EmailAddress.fill(EmailAddress);
    await this.Password.click();
    await this.Password.fill(Password);
}


}

