import { Page, Locator, expect } from '@playwright/test';
import { link } from 'fs';

export class PersonalInfo {


    readonly page: Page;
    readonly Title: Locator;
    readonly FirstName: Locator;
    readonly LastName: Locator;
    readonly Day: Locator;
    readonly Month: Locator;
    readonly Year: Locator;
    readonly postcode: Locator;
    readonly FindAddress: Locator;
    readonly SelectAddress: Locator;
    readonly nextbutton: Locator;
    readonly email: Locator;
    readonly Cemail: Locator;
    readonly telNumber: Locator;
    readonly CAddress: Locator;
    readonly CheckAddressbox: Locator;
    readonly Checkemail: Locator;
    readonly CheckPost: Locator;
    readonly ILSum: Locator;
    readonly NI: Locator;
    readonly ILcheck: Locator;
    readonly SpinButton: Locator;
    readonly Account: Locator;
    readonly SortCode: Locator;
    readonly AccountNumber: Locator;
    readonly AMname: Locator;
    readonly SignAccount: Locator;
    readonly FundAllocation: Locator;
    readonly Skipstep: Locator;
    readonly Declaration1: Locator;
    readonly Declaration2: Locator;
    readonly Submit: Locator;
    readonly ThankYou: Locator;
    readonly AcceptCookies: Locator;
    readonly JISA: Locator;
    readonly JISAB2U: Locator;
    readonly SelectJISA: Locator
    readonly MYEasySelectJISA: Locator
    readonly MYClimateLeader: Locator;
    readonly Investment: Locator;
    readonly AtextJISA: Locator;
    readonly AChildText: Locator;
    readonly AMyDeatils: Locator;
    readonly AMyPayment: Locator;
    readonly AFundCoice: Locator;
    readonly AOnlineAccount: Locator;
    readonly ADetails: Locator;





    constructor(page: Page) {
        PersonalInfo

        this.page = page;
        this.Title = page.getByLabel('Title *');
        this.FirstName = page.getByRole('textbox', { name: 'First Name *' });
        this.LastName = page.getByRole('textbox', { name: 'Surname *' });
        this.Day = page.getByLabel('Day *');
        this.Month = page.getByLabel('Month *');
        this.Year = page.getByLabel('Year *');
        this.postcode = page.getByRole('textbox', { name: 'Your postcode * (UK residents' });
        this.FindAddress = page.getByRole('button', { name: 'Find address' });
        this.SelectAddress = page.getByRole('combobox');
        this.nextbutton = page.getByRole('button', { name: 'Next' });
        this.NI = page.getByRole('textbox', { name: 'Your National Insurance' });
        this.email = page.getByRole('textbox', { name: 'Email address *', exact: true });
        this.Cemail = page.getByRole('textbox', { name: 'Confirm email address *', exact: true });
        this.telNumber = page.getByRole('textbox', { name: 'Telephone number *' })
        this.CAddress = page.locator('label').filter({ hasText: 'Same as child\'s address' });
        this.CheckAddressbox = page.getByRole('checkbox', { name: 'Same as child\'s address' });
        this.Checkemail = page.locator('label').filter({ hasText: 'By email' });
        this.CheckPost = page.locator('label').filter({ hasText: 'By post' });
        this.ILSum = page.locator('label').filter({ hasText: 'Make an initial lump-sum' });
        this.ILcheck = page.getByRole('radio', { name: 'Make an initial lump-sum' });
        this.SpinButton = page.getByRole('spinbutton', { name: 'Initial lump-sum payment *' });
        this.SpinButton = page.getByRole('spinbutton', { name: 'Initial lump-sum payment *' });
        this.Account = page.getByRole('textbox', { name: 'Account Holder *' });
        this.SortCode = page.getByRole('textbox', { name: 'Sort Code *' });
        this.AccountNumber = page.getByRole('textbox', { name: 'Account number *' });
        this.AMname = page.locator('label').filter({ hasText: 'The account is in my name *' });
        this.SignAccount = page.locator('label').filter({ hasText: 'I am the only signatory' });
        this.FundAllocation = page.getByRole('spinbutton', { name: 'Mixed Asset: Balanced Fund ISA' });
        this.Skipstep = page.getByRole('button', { name: 'Skip this step' });
        this.Declaration1 = page.locator('label').filter({ hasText: 'I confirm that I have read' });
        this.Declaration2 = page.locator('label').filter({ hasText: 'I confirm I have read the' });
        this.Submit = page.getByRole('button', { name: 'Submit and apply' });
        this.ThankYou = page.getByRole('heading', { name: 'Thank you for applying for a' });
        this.AcceptCookies = page.getByRole('button', { name: 'Accept Cookies' });
        this.JISA = page.getByRole('link', { name: 'My Choice Junior ISA', exact: true });
        this.JISAB2U = page.getByRole('link', { name: 'My Choice (Junior ISA) - B2U' });
        this.SelectJISA = page.getByRole('link', { name: 'My Select Junior ISA', exact: true });
        this.MYEasySelectJISA = page.getByRole('link', { name: 'My Easy Select (Junior ISA)' });
        this.MYClimateLeader = page.getByRole('link', { name: 'My Climate Leader Select (Junior ISA)' });
        this.Investment = page.getByRole('textbox', { name: 'What are you investing for?' });
        // this.AtextJISA = page.getByRole('heading',{ name:'1. Getting started with a My Choice (Junior ISA)'});
        // this.AtextJISA = page.getByRole('heading', { name: /1\. Getting started with a .* \(Junior ISA\)/ });
        this.AtextJISA = page.getByRole('heading', { name: /1\.\s*Getting started with a [\s\S]*Junior ISA/i });
        this.AChildText = page.getByRole('heading', { name: "2. Child's details" });
        this.AMyDeatils = page.getByRole('heading', { name: '3. My details' });
        this.AMyPayment = page.getByRole('heading', { name: '4. My payment details' });
        this.AFundCoice = page.getByRole('heading', { name: '5. Fund choice' });
        this.AOnlineAccount = page.getByRole('heading', { name: /^[56]\.\s*Set up my online account$/ });
        this.ADetails = page.getByRole('heading', { name: /^[67]\.\s*Check my details and apply$/ });


    };

    async AcCookies() {

        await this.AcceptCookies.click();
    }

    async JuniorISA() {

        await this.JISA.click();

    }

    async JuniiorISAB2U() {

        await this.JISAB2U.click();
    }

    async MYSelectJISA() {

        await this.SelectJISA.click();
    }


    async MESelectJISA() {

        await this.MYEasySelectJISA.click();
    }

    async MYClimateLeaderJISA() {
        await this.MYClimateLeader.click();

    }

    async Invest() {
        //await expect(this.AtextJISA).toHaveText(/1\. Getting started with a .* \(Junior ISA\)/);
        await expect(this.AtextJISA).toHaveText(/1\.\s*Getting started with a [\s\S]*Junior ISA/i);
        await this.AtextJISA.isVisible();
        await this.Investment.click();
        await this.Investment.fill('Car');
    }


    async enterdetails() {
        await expect(this.AChildText).toHaveText("2. Child's details");
        await this.Title.selectOption('Master');
        await this.FirstName.click();
        await this.FirstName.fill('John');
        await this.LastName.click();
        await this.LastName.fill('Scott');
        await this.Day.selectOption('1');
        await this.Month.selectOption('2');
        await this.Year.selectOption('2015');
        await this.postcode.fill('g2 4hj');
        await this.FindAddress.click();
        await this.SelectAddress.nth(4).selectOption('0');

        await this.page.pause();


    }

    async Nbutton() {

        await this.nextbutton.click();
    }

    async EnterParentDetails() {
        await expect(this.AMyDeatils).toHaveText('3. My details');

        await this.Title.selectOption('Mr');
        await this.FirstName.click();
        await this.FirstName.fill('James');
        await this.LastName.click();
        await this.LastName.fill('Michael');
        await this.Day.selectOption('1')
        await this.Month.selectOption('2')
        await this.Year.selectOption('1980')
        await this.NI.click();
        await this.NI.fill('SC989898C');
        await this.email.click();
        await this.email.fill('ankurmittal@leith.co.uk');
        await this.Cemail.click();
        await this.Cemail.fill('ankurmittal@leith.co.uk');
        await this.telNumber.click();
        await this.telNumber.fill('07947589851');


    }
    async DetailsConfirm() {
        await this.CAddress.click();
        await this.CAddress.check();
        await this.Checkemail.check();
        await this.CheckPost.click();
        await this.CheckPost.check();
    }
    async BankDetails() {
        await expect(this.AMyPayment).toHaveText('4. My payment details');
        await this.ILSum.click();
        await this.ILcheck.check();
        await this.SpinButton.click();
        await this.SpinButton.fill('100');
        await this.Account.click();
        await this.Account.fill('Test Me');
        await this.SortCode.click();
        await this.SortCode.fill('09-01-28');
        await this.AccountNumber.click();
        await this.AccountNumber.fill('03745521');
        await this.AMname.click();
        await this.AMname.check();
        await this.SignAccount.click();
        await this.SignAccount.check();




    }

    async Fund() {
        await expect(this.AFundCoice).toHaveText('5. Fund choice');
        await this.FundAllocation.click();
        await this.FundAllocation.fill('100');
    }

    async SkipTheStep() {
        //await (expect(this.ADetails.isVisible()));
        await expect(this.AOnlineAccount).toHaveText(/^[56]\.\s*Set up my online account$/);
        await this.Skipstep.click();

    }
    async DeclarationPage() {
        await expect(this.ADetails).toHaveText(/^[67]\.\s*Check my details and apply$/);
        //await this.ADetails.isVisible();
        await this.Declaration1.click();
        await this.Declaration1.check();
        await this.Declaration2.click();
        await this.Declaration2.check();
        //await this.Submit.click();
       await this.Submit.click({ noWaitAfter: true });
        await expect(this.page).toHaveURL(/forms\.test\.sfa\.digital\/apply\/.*\/complete/, { timeout: 60000 });
        //await this.page.goto('https://forms.test.sfa.digital/apply/my-choice-junior-isa/complete');

       await expect(this.page).toHaveURL(/https:\/\/forms\.test\.sfa\.digital\/apply\/.*\/complete/);
        
     await expect(this.ThankYou.isVisible());
    }

};







/*await expect(page.getByRole('heading')).toContainText('1. Getting started with a My Choice (Junior ISA)');
await expect(page.locator('h1')).toContainText('2. Child\'s details');
await expect(page.locator('h1')).toContainText('3. My details');
await expect(page.locator('h1')).toContainText('4. My payment details');
 await expect(page.locator('h1')).toContainText('5. Fund choice');
 await expect(page.locator('h1')).toContainText('6. Set up my online account');
 await expect(page.locator('h1')).toContainText('7. Check my details and apply');*/