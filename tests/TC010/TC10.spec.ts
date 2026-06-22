import { test, expect } from '@playwright/test';
test('Login the application', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    await expect(page).toHaveTitle(/Demo Web Shop/);
    const login = page.locator('.ico-login').click();
    await page.locator('[name="Email"]').fill('dinkrishnamoorthy@gmail.com');
    await page.locator('[name="Password"]').fill('Dinesh@02');
    await page.locator('[type="submit"]').nth(1).click();
    await page.getByRole('link',{name: 'Books'}).nth(0).click();
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await page.locator(".bar-notification success").isVisible();
    await page.getByRole('link', { name: 'shopping cart', exact: true }).click();
    //await expect(page.locator('.product-name')).toContainText('Health Book');
    const expectedProduct = 'Health Book';
    const productNames = await page.locator('.product-name').allTextContents();
    expect(productNames).toContain(expectedProduct);

 //TC011--- Apply invalid coupon

 //Capture the total qnty total
 
  const totalqty = await page.locator('.product-subtotal').nth(0).textContent();
  console.log(totalqty);

  await page.locator(".discount-coupon-code").fill('adbcee');
  await page.locator('[name="applydiscountcouponcode"]').click();
  await page.getByText('The coupon code you entered').isVisible();


// Capture second amount
const displayedAmount = await page.locator('.product-subtotal').nth(0).textContent();
console.log(displayedAmount);

//Verification of two amounts

expect(displayedAmount?.trim()).toBe(totalqty);

  


});
