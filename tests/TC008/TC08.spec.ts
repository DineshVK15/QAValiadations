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
    await page.locator(".bar-notification success").isVisible();
    await page.getByRole('link', { name: 'shopping cart', exact: true }).click();
    expect(await page.locator('.qty-input').count()).toBeGreaterThan(0);
    await expect(page.locator('.product-name')).toContainText('Health Book');
    await expect(page.locator('.product-unit-price')).toContainText('10');
    expect(await page.locator('.product-subtotal').count()).toBeGreaterThan(0);

//Update the Quantity

const qty = page.locator('input[type="text"]');
await qty.nth(1).fill('3');

// Capture the total number
const totalqty = await page.locator(".product-subtotal").textContent();
console.log(totalqty);
await page.getByRole('button',{name:'Update shopping cart' }).click();

// Verification of updated Quantity
await expect(page.locator('.product-subtotal')).toContainText('3');
console.log('newqty');

expect('newqty').not.toBe(totalqty);







});