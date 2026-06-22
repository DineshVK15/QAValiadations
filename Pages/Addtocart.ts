import { Locator, Page } from "@playwright/test";

// Define type-safe properties for the page and its locators
export class Productselection{

    readonly page: Page;
    readonly imageName: Locator;
    //readonly addtocart: Locator;
    readonly productCard:Locator;


    constructor(page: Page){
        this.page=page;
        this.imageName=page.locator('div[alt="Cropped Stay Groovy off white"]')

        
        this.productCard=page.locator('.sc-124al1g-2')

        {
            hasText: 'Cropped Stay Groovy off white'
        }
        
    }
    async productSelection(){

        await this.productCard.getByRole('button',{name: 'Add to cart'}).nth(0).click();


    }
}


