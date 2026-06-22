import { test, expect } from '@playwright/test';
import { Productselection} from '../../Pages/Addtocart';
import { Productvalidation} from '../../Pages/ProductVerification-Addtocart';

//Using POM Addtocart and Productverification-Addtocart

test('Verify user can select the product', async ({ page }) => {

    // Navigate to application
    await page.goto('https://react-shopping-cart-67954.firebaseapp.com/products?utm_source=chatgpt.com');

    // Create object of POM class
    const product = new Productselection(page);
    const Validationpage=new Productvalidation(page);

    // Perform action
    await product.productSelection();
    await Validationpage.productValidation();
    await page.screenshot({path:'screenshots/123.png'});//Screenshot





});