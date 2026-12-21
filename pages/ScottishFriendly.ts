import {Page, Locator, expect} from '@playwright/test';

export class ScottishForm {
readonly page: Page;
readonly FirstName: Locator;
readonly SurName: Locator;


constructor (page:Page){

 this.page=page;
 this.FirstName=page.getByRole('textbox', { name: 'First name'});
 this.SurName=page.getByRole('textbox', { name: 'Surname'});
  
}

async entername(FirstName:string, SurName:string)
{
//await this.FirstName.click();
await this.page.pause();
await this.FirstName.fill(FirstName);
//await this.SurName.click();
await this.SurName.fill(SurName);

}



}



