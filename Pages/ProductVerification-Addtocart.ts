import { Locator, Page } from "@playwright/test";
import{CartPageLocators} from '../locators/cartpagelocators.ts';

// Define type-safe properties for the page and its locators
export class Productvalidation{

    readonly page: Page;
    readonly pv: Locator;

    constructor(page: Page){
        this.page=page;
        this.pv=page.locator(CartPageLocators.productName); // Locator
        
    }
    async productValidation(){

        await this.pv.textContent()
        
    }
}


