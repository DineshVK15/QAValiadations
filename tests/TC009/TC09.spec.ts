import { test, expect } from '@playwright/test';

test('Login the application', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    await expect(page).toHaveTitle(/Demo Web Shop/);
    const login = page.locator('.ico-login').click();
    await page.locator('[name="Email"]').fill('dinkrishnamoorthy@gmail.com');
    await page.locator('[name="Password"]').fill('Dinesh@02');
    await page.locator('[type="submit"]').nth(1).click();
    await page.getByRole('link',{name: 'Books'}).nth(0).click();
    await page.getByRole('button', { name: 'Add to cart' }).first().isVisible();
    await page.getByRole('link',{name: 'computers'}).nth(0).click()
    await page.getByRole('link',{name: 'desktops'}).nth(1).click()
    await page.getByRole('button', { name: 'Add to cart' }).first().isVisible();
    await page.getByRole('link',{name: 'electronics'}).nth(0).click()
    //await page.getByRole('link', { name: 'Camera, photo', description: 'Show products in category Camera, photo', exact: true }).click();
    //await page.getByRole('link',{name: 'camera-photo'}).nth(0).click()
    await page.getByRole('link',{name: 'Apparel & Shoes'}).nth(0).click()
    await page.getByRole('button', { name: 'Add to cart' }).first().isVisible();

    


    





    






});