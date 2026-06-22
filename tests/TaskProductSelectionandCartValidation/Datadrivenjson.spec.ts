import {test , expect} from '@playwright/test';
import {ProductTestdata } from '../../testdata.json'

test ('Same Product Add to Cart', async ({page}) => {
// Calling URL via JSON(testdata)
await page.goto(ProductTestdata.URL);

const addtocart = page.locator('button:has-text("Add to cart")');

const pricecard = page.locator('.sc-124al1g-6.ljgnQL');

const targetPrice = ProductTestdata.ProductPrice;// passed Data through testdata.json file

const count = await pricecard.count();
await page.waitForLoadState('load',{timeout:3000});
for (let i = 0; i < count; i++) {

  const priceText = await pricecard.nth(i).textContent();

    if (priceText && priceText.includes(targetPrice)) {

        await addtocart.nth(i).click();

    };

}
//Verification of product in the cart
const productnameverification = await page.locator('.sc-11uohgb-2.elbkhN').allTextContents();
console.log(productnameverification);

//Verification of the Quantity
// const Quantity= page.locator('.sc-11uohgb-3.gKtloF').allTextContents();
// console.log(Quantity)

const items = await page.locator('.sc-11uohgb-3.gKtloF').allInnerTexts();

for (const item of items) {
  const quantity = item.match(/Quantity:\s*(\d+)/)?.[1];
  console.log(quantity);
}
//cart total calculations---> fetching the cart value for both the products
const pricetext =await page.locator('.sc-11uohgb-4.bnZqjD').allTextContents();
console.log(pricetext)
// 
const cleanedPrices = pricetext.map(price =>
  price.match(/\d+\.\d+/)?.[0]
);

console.log(cleanedPrices);

const [product1Price, product2Price] = cleanedPrices;

console.log(product1Price);
console.log(product2Price);

// Add both the values
const total=(Number(product1Price)+Number(product2Price))
const removedecimaltotal= total.toFixed(2);

console.log(removedecimaltotal)

const subtotal= await page.locator('.sc-1h98xa9-9.jzywDV').textContent();
const dollarremovaltotal=subtotal?.replace(/\$|\s/g, '')

//const dollarRemovalTotal = subtotal?.replace(/[$\s]/g, '');
//console.log(subtotal?.replace(/\$|\s/g, ''));// $ 29.80 to 29.80
console.log(dollarremovaltotal)

// Verification of two values
// expect(total).toBe(subtotal?.replace(/\$|\s/g, ''));

await expect(dollarremovaltotal).toBe(removedecimaltotal);

});



 
