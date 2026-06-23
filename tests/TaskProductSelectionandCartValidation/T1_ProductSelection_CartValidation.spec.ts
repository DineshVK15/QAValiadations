import {test , expect} from '@playwright/test';

test ('Same Product Add to Cart', async ({page}) => {
//Navigate to the shopping cart Application

await page.goto('https://react-shopping-cart-67954.firebaseapp.com/products?utm_source=chatgpt.com');

//Locate all add to cart and Product price elements

const addtocart = page.locator('button:has-text("Add to cart")'); // Add to cart Button

const pricecard = page.locator('.sc-124al1g-6.ljgnQL'); //product price class--common

//Prduct price to be declared in the variable targetprice

const targetPrice = '$14.90';

// Wait for page to load completely
await page.waitForLoadState('load',{timeout:3000});


// Iterate through all product prices and add matching products to cart
const count = await pricecard.count();

for (let i = 0; i < count; i++) {

  const priceText = await pricecard.nth(i).textContent();

  // Click corresponding "Add to cart" button when target price(14.90) is found

    if (priceText && priceText.includes(targetPrice)) {

        await addtocart.nth(i).click();

    };

}
//Verification of product in the cart../ Retrieve and display product names added to the cart
const productnameverification = await page.locator('.sc-11uohgb-2.elbkhN').allTextContents();
console.log(productnameverification);
await page.screenshot({path:'screenshots/Product.png'});
//Verification of product available in the cart

//await expect(page.locator('.sc-1h98xa9-3.VLMSP')).toHaveText('2');


// Retrieve quantity information for all products in the cart
const items = await page.locator('.sc-11uohgb-3.gKtloF').allInnerTexts();

 // Extract and display quantity values from text (e.g., "Quantity: 1")

for (const item of items) {
  const quantity = item.match(/Quantity:\s*(\d+)/)?.[1];
  console.log(quantity);
}
//cart total calculations---> fetching the cart value for both the products
const pricetext =await page.locator('.sc-11uohgb-4.bnZqjD').allTextContents();
console.log(pricetext)
// 
const cleanedPrices = pricetext.map(price =>
  price.match(/\d+\.\d+/)?.[0]  //remove the other string--capture the number alone
);

console.log(cleanedPrices);

 // Store individual product prices

const [product1Price, product2Price] = cleanedPrices;

console.log(product1Price);
console.log(product2Price);

// Add both the values
const total=(Number(product1Price)+Number(product2Price))
const removedecimaltotal= total.toFixed(2); // 29.8 make sure to get the fixed 29.80

console.log(removedecimaltotal)

// Retrieve subtotal displayed in the UI

const subtotal= await page.locator('.sc-1h98xa9-9.jzywDV').textContent();  //Subtotal value

// Remove currency symbol and whitespace for comparison
const dollarremovaltotal=subtotal?.replace(/\$|\s/g, '') //Removal of $ sign

//const dollarRemovalTotal = subtotal?.replace(/[$\s]/g, '');
//console.log(subtotal?.replace(/\$|\s/g, ''));// $ 29.80 to 29.80
console.log(dollarremovaltotal)

// Verification of two values


await expect(dollarremovaltotal).toBe(removedecimaltotal);

});
