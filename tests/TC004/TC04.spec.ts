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
    await expect(page).toHaveURL(/.*search.*/);
    await page.getByRole('button',{name: 'Add to cart'}).isVisible();
    await page.getByRole('link',{ name: 'Health Book', exact: true }).isVisible();


});