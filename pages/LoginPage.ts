import {Locator, Page, expect, test} from '@playwright/test';
//import test from 'node:test';
import { attachment } from "allure-js-commons";

export type User={
    username: string,
    password: string
}
export class LoginPage {

    private readonly page: Page; 

    private readonly UsernameField: Locator;
    private readonly PasswordField: Locator;
    private readonly LoginButton: Locator;
    private readonly alertMessage: Locator;

    constructor(page: Page){
        this.page=page;

        this.UsernameField = page.getByPlaceholder('Username');
        this.PasswordField = page.getByPlaceholder('Password');
        this.LoginButton = page.locator('[type="submit"]')
        this.alertMessage = page.getByRole('alert');
    }
        async navigatetoOrangeHrm(){
            await this.page.goto('');
        }

        private async enterUsername(Username:string){
            await test.step("Enter value in username field", async ()=>{
                 await this.UsernameField.fill(Username);
            })
        }

        private async enterPassword(Password:string){
            await test.step("Enter value in password field", async()=>{
                await this.PasswordField.fill(Password);
            })
        }
        private async clickLoginButton(){
            await test.step("to click login button", async()=>{
            await this.LoginButton.click();
            })
        }
        // sync loginToOrangeHrmUsingCreds(username: string, password:string){
            
        // }

        async logintoOrangeHrm(Username: string, Password: string){
            await test.step("login to orange HRM", async()=>{
            await this.enterUsername(Username);
            await this.enterPassword(Password);
            await this.clickLoginButton();
            })         
        }
        async checkInvalidLoginSuccess(){
            await test.step("invalid success message", async()=>{
            await expect (this.alertMessage).toBeVisible()
            })
        }
    }
    
