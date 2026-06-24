import { test, expect } from '@playwright/test';
test('Login the application', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/books');
    await page.getByRole('heading', { name: 'Books' }).isVisible();
    // Comparison of the two books
const product1 = await page.locator('.product-title').nth(0).innerText();
const product2 = await page.locator('.product-title').nth(1).innerText();

expect(product1).not.toEqual(product2);
await page.screenshot({ path: 'screenshot.png', fullPage: true });;
await page.getByRole('link', { name: 'Log in' }).click();
await page.waitForTimeout(2000);

});