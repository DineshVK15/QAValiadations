import { test, expect } from '@playwright/test';

test('Login the application', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    await expect(page).toHaveTitle(/Demo Web Shop/);
    const login = page.locator('.ico-login').click();
    await page.locator('[name="Email"]').fill('dinkrishnamoorthy@gmail.com');
    await page.locator('[name="Password"]').fill('Dinesh@02');
    await page.locator('[type="submit"]').nth(1).click();
    await page.locator("#small-searchterms").click();
    await page.locator("#small-searchterms").fill('book');
    await page.locator('[type="submit"]').nth(0).click();
    await page.locator(".product-title").nth(0).click();
    await page.getByRole('button', { name: 'Add to cart' }).first().click();

//TC--006 Add product to the cart
    await page.locator(".bar-notification success").isVisible();
    await page.getByRole('link', { name: 'shopping cart', exact: true }).click();
    expect(await page.locator('.qty-input').count()).toBeGreaterThan(0);
    await expect(page.locator('.product-name')).toContainText('Health Book');
    await expect(page.locator('.product-unit-price')).toContainText('10');
    expect(await page.locator('.product-subtotal').count()).toBeGreaterThan(0);

 //TC--007 Remove item from cart 
 
 //""""""""""Click all the checkbox"""""""""""""
 
 const checkboxes = page.locator('input[type="checkbox"]');
 const count = await checkboxes.count();
 for (let i = 0; i < count; i++) {
  await checkboxes.nth(i).check();
}
  await page.getByRole('button', {name: 'Update shopping cart'}).click();
  await expect(page.getByText('Your Shopping Cart is empty! ')).toBeVisible();


});


