
import { expect, Locator, Page } from "@playwright/test";
export class Homepage{
 private Homapagemsg:Locator;

 constructor(page:Page)
 {
    this.Homapagemsg=page.getByRole('button',{name: 'Add to cart'});
 }

async VerifyHomepage()
{
await this.Homapagemsg.isVisible();
}

}