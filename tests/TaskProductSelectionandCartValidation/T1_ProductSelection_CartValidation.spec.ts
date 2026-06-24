// Import Playwright test and assertion libraries
import { test, expect } from '@playwright/test';

// Import Page Object class (currently not used in this test)
import { Productvalidation } from '../../Pages/ProductVerification-Addtocart';

// Test case to validate product selection and cart functionality
test('Same Product Add to Cart', async ({ page }) => {

    // Navigate to the shopping cart application
    await page.goto('https://react-shopping-cart-67954.firebaseapp.com/products?utm_source=chatgpt.com'); //launch the URL

    // Target price used to identify products
    const targetPrice = '$14.90';       // price 

    // Locate all product cards displayed on the page
    const entireproductCards = page.locator('div[class*="sc-124al1g-2"]'); //this class displays entire text, image,price and Name

    // Store selected product names for later verification
    const selectedProducts: string[] = [];  //selectedProducts is an array of strings and stores the multiple variable in an array 

    // Wait until page load is completed
    await page.waitForLoadState('load', { timeout: 3000 });   //timeout

    // Get total number of product cards
    const count = await entireproductCards.count(); //how many products are there in the application (e.g 16 products)

    // Iterate through all product cards
    for (let i = 0; i < count; i++) {

        // Get current product card
        const card = entireproductCards.nth(i); //picks the entire products

        // Retrieve complete text from the card
        const text = await card.innerText(); // Returns the visible text of that element eg: Freeshipping, Black t shirt and price, and multipled price

        // Check whether card contains target price
        if (text.includes(targetPrice)) { 

            // Print matched card details
            //console.log('Matched Card:');
            //console.log(text);

            // Split card text into separate lines and remove blank lines
            const lines = text.split('\n')             // \n represents the new line
                .filter(line => line.trim() !== '');  //Line is an arrow function line.trim() removes spaces before and after the text.

            // Store product name for validation
            selectedProducts.push(lines[1]);         //Zero based indexing -->Lines[1] provide the product name as it is lying in the lines[1}]

            // Click Add to Cart button for matching product
            await card.getByRole('button', { name: 'Add to cart' }).click();   //click the Add to cart button for the matching product
        }
    }

    // Print all selected products
    console.log('\nProducts identified:');                     //log .. means in the new line
    selectedProducts.forEach(product => console.log(product));  //store the item in the product and print it

    // Retrieve all product names displayed in the cart
    const productnameverification =
        await page.locator('.sc-11uohgb-2.elbkhN').allTextContents(); // get the product names in the cart

    // Print product names available in cart
    console.log(productnameverification);            // print the name

    // Verify cart product names match selected products
    expect(productnameverification.sort()).toEqual(selectedProducts.sort()); // Verification of product name  in the page and the cart

    // Retrieve all prices displayed in cart
    const cartPrices =
        await page.locator('.sc-11uohgb-4.bnZqjD').allTextContents();   // class indicates the entire value in the cart

    // Verify at least one cart item contains target price
        //   expect(cartPrices.some(price =>
        // price.includes(targetPrice))).toBeTruthy();

        expect(cartPrices.some(price =>price.replace(/\s/g, '').includes(targetPrice.replace(/\s/g, '')) )).toBeTruthy();  // \s remove any whitespaces g replace all occurence

    // Retrieve cart badge count displayed near cart icon
    const cartquantity =
        await page.locator('.sc-1h98xa9-3.VLMSP').textContent(); // in the cart quantity

    // Convert badge count into number
    const cartcount = Number(cartquantity);    // converts the string into the number "3" into 3

    // Print cart badge count
    console.log(cartquantity);              //Print 

    // Retrieve quantity details of all products in cart
    const items =
        await page.locator('.sc-11uohgb-3.gKtloF').allInnerTexts();  // taken the quantities, T shirt and the text(all)

    // Variable to store total quantity count
    let totalQuantity = 0; //declares the variable initialize with the value 0 .. let allows to change the value

    // Loop through each cart item
    for (const item of items) {                                      

        // Extract quantity value using regex
        const quantity = Number(item.match(/Quantity:\s*(\d+)/)?.[1] || 0);           //Extracting a quantity from a string using regex 

        // Print individual product quantity
        console.log(quantity);                                           

        // Add quantity to running total
        totalQuantity += quantity; // 1 +1  = 2 totalQuantity                                                  //
    }

    // Print calculated quantity
    console.log('Total Quantity:', totalQuantity);  // Print the total quantity

    // Print cart badge count
    console.log('Cart Badge Count:', cartquantity);   // cart quantity

    // Verify badge count equals sum of product quantities
    expect(totalQuantity).toBe(cartcount);         // total quantity is equal to cartcount

    // Retrieve all product prices from cart
    const pricetext = await page.locator('.sc-11uohgb-4.bnZqjD').allTextContents();         // $14.90

    // Remove currency symbols and convert prices to numbers
    const cleanedPrices = pricetext.map(price => Number(price.replace(/[^\d.]/g, ''))).filter(price => !isNaN(price)); //.map transform each item ..remove everything not a mumber

    // Print cleaned numeric prices
    console.log('Individual Prices:', cleanedPrices);

    // Calculate subtotal by summing all prices
    const total =
        cleanedPrices.reduce((sum, price) => sum + price, 0); //2+2 =4 sum the value

    // Format subtotal to two decimal places
    const calculatedSubtotal = total.toFixed(2); // 2 digits

    // Print calculated subtotal
    console.log('Calculated Subtotal:', calculatedSubtotal);
    await page.screenshot({path:'calculated/123.png'});

    // Retrieve subtotal displayed in UI
    const subtotalText =
        await page.locator('.sc-1h98xa9-9.jzywDV').textContent();  //ssubtotal value

    // Remove currency symbols and spaces
    const uiSubtotal =
        subtotalText?.replace(/[^\d.]/g, '').trim();  // remove the symbol

    // Print UI subtotal
    console.log('UI Subtotal:', uiSubtotal);

    // Verify UI subtotal matches calculated subtotal
    expect(uiSubtotal).toBe(calculatedSubtotal);

});