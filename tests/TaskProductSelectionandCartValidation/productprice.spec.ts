import {test , expect} from '@playwright/test';
import { Productvalidation } from '../../Pages/ProductVerification-Addtocart';

test ('Same Product Add to Cart', async ({page}) => {
//Navigate to the shopping cart Application

await page.goto('https://react-shopping-cart-67954.firebaseapp.com/products?utm_source=chatgpt.com');
const targetPrice= "$14.90";
const priceLocator = page.locator(
  `xpath=//p[contains(normalize-space(.), '${targetPrice}')]`

);
//console.log(await priceLocator.count());

const priceText = await priceLocator.first().textContent();

  console.log(priceText);

await expect(priceText).toContain(targetPrice)
});
