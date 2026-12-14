# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DashboardPage.spec.ts >> verify Login Functionality >> verify My Information option
- Location: tests\DashboardPage.spec.ts:18:9

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - heading "Press space to play" [level=1] [ref=e6]
    - generic [ref=e7]:
      - paragraph [ref=e8]: "Try:"
      - list [ref=e9]:
        - listitem [ref=e10]: Checking the network cables, modem, and router
        - listitem [ref=e11]: Reconnecting to Wi-Fi
        - listitem [ref=e12]:
          - link "Running Windows Network Diagnostics" [ref=e13] [cursor=pointer]:
            - /url: javascript:diagnoseErrors()
    - generic [ref=e14]: ERR_INTERNET_DISCONNECTED
  - application "Dino game, press space to play" [ref=e16]
```

# Test source

```ts
  1  | import {Locator, Page, expect, test} from '@playwright/test';
  2  | //import test from 'node:test';
  3  | import { attachment } from "allure-js-commons";
  4  | 
  5  | export type User={
  6  |     username: string,
  7  |     password: string
  8  | }
  9  | export class LoginPage {
  10 | 
  11 |     private readonly page: Page; 
  12 | 
  13 |     private readonly UsernameField: Locator;
  14 |     private readonly PasswordField: Locator;
  15 |     private readonly LoginButton: Locator;
  16 |     private readonly alertMessage: Locator;
  17 | 
  18 |     constructor(page: Page){
  19 |         this.page=page;
  20 | 
  21 |         this.UsernameField = page.getByPlaceholder('Username');
  22 |         this.PasswordField = page.getByPlaceholder('Password');
  23 |         this.LoginButton = page.locator('[type="submit"]')
  24 |         this.alertMessage = page.getByRole('alert');
  25 |     }
  26 |         async navigatetoOrangeHrm(){
> 27 |             await this.page.goto('');
     |                             ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
  28 |         }
  29 | 
  30 |         private async enterUsername(Username:string){
  31 |             await test.step("Enter value in username field", async ()=>{
  32 |                  await this.UsernameField.fill(Username);
  33 |             })
  34 |         }
  35 | 
  36 |         private async enterPassword(Password:string){
  37 |             await test.step("Enter value in password field", async()=>{
  38 |                 await this.PasswordField.fill(Password);
  39 |             })
  40 |         }
  41 |         private async clickLoginButton(){
  42 |             await test.step("to click login button", async()=>{
  43 |             await this.LoginButton.click();
  44 |             })
  45 |         }
  46 |         // sync loginToOrangeHrmUsingCreds(username: string, password:string){
  47 |             
  48 |         // }
  49 | 
  50 |         async logintoOrangeHrm(Username: string, Password: string){
  51 |             await test.step("login to orange HRM", async()=>{
  52 |             await this.enterUsername(Username);
  53 |             await this.enterPassword(Password);
  54 |             await this.clickLoginButton();
  55 |             })         
  56 |         }
  57 |         async checkInvalidLoginSuccess(){
  58 |             await test.step("invalid success message", async()=>{
  59 |             await expect (this.alertMessage).toBeVisible()
  60 |             })
  61 |         }
  62 |     }
  63 |     
  64 | 
```