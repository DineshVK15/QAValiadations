// src/pages/LoginPage.ts
import { Locator, Page } from "@playwright/test";

// Define type-safe properties for the page and its locators
export class Loginpage{
    private page: Page;
    private email: Locator;
    private Password:Locator;
    private loginbutton: Locator;

// Keep selectors centralized inside the constructor
    
    constructor(page:Page)
    {
    this.page=page;
    this.email=page.locator('[name="Email"]');
    this.Password=page.locator('[name="Password"]');
    this.loginbutton=page.locator('[type="submit"]');

    }

    //Navigate directly to the login view
    async goto(){
        await this.page.goto('https://demowebshop.tricentis.com/login');

    }
    // Enter the Login details
    async doLogin(email:string,password:string)
    {
        await this.email.fill(email);
        await this.Password.fill(password);
        await this.loginbutton.nth(1).click();
    }


} 