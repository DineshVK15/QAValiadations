import { test, expect } from '@playwright/test';
 
test('Same Product Add to Cart', async ({ page }) => {
    //Navigate to the shopping cart Application
 
    await page.goto('https://react-shopping-cart-67954.firebaseapp.com/products?utm_source=chatgpt.com');
 
    //Locate all add to cart and Product price elements
   
     const targetPrice = '$14.90';
    //const productname= page.locator("const locator = page.locator(`//p[contains(normalize-space(.), '${targetprice}')]`);");
    //div[.//b[text()='14'] and .//span[text()='.90']]/preceding-sibling::p
    const addtocart = page.locator('button:has-text("Add to cart")');
 
    const pricecard = page.locator('.sc-124al1g-6.ljgnQL');
 
    //Prduct price to be declared in the variable targetprice
 
    
 
    // Wait for page to load completely
    await page.waitForLoadState('load', { timeout: 3000 });
 
 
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
 
    //Verification of the Quantity
    // const Quantity= page.locator('.sc-11uohgb-3.gKtloF').allTextContents();
    // console.log(Quantity)
 
 
    // Retrieve quantity information for all products in the cart
    const items = await page.locator('.sc-11uohgb-3.gKtloF').allInnerTexts();
 
    // Extract and display quantity values from text (e.g., "Quantity: 1")
 
    for (const item of items) {
        const quantity = item.match(/Quantity:\s*(\d+)/)?.[1];
        console.log(quantity);
    }
    //cart total calculations---> fetching the cart value for both the products
    const pricetext = await page.locator('.sc-11uohgb-4.bnZqjD').allTextContents();
    console.log(pricetext)
    //
    // const cleanedPrices = pricetext.map(price =>
    //     `$${price.match(/\d+\.\d+/)?.[0]}`
    const cleanedPrices = pricetext.map(price => price.match(/\d+\.\d+/)?.[0]).filter(Boolean).map(Number);

     console.log(cleanedPrices);
 
    console.log(cleanedPrices);
 
    // Store individual product prices
 
    const [product1Price, product2Price] = cleanedPrices;
 
    console.log(product1Price);
    console.log(product2Price);
 
    // Add both the values
    //const total = '$' + (Number(product1Price.slice(1)) + Number(product2Price.slice(1))).toFixed(2);
    //console.log(total);
 
    // Retrieve subtotal displayed in the UI
 
    const subtotal = await page.locator('.sc-1h98xa9-9.jzywDV').textContent();
    const cleanedPrice = subtotal?.replace(/\s/g, '');
    console.log(cleanedPrice);
 
});
