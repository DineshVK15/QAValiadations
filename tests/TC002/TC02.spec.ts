import { test, expect } from '@playwright/test';

test('Login the application', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    await expect(page).toHaveTitle(/Demo Web Shop/);
    const login = page.locator('.ico-login').click();
    await page.locator('[name="Email"]').fill('dinkrishnamoorthy@gmail.com');
    await page.locator('[name="Password"]').fill('Dinesh@02');
    //const submit = page.locator('.button-1 login-button').click();
    await page.locator('[type="submit"]').nth(1).click();
    //await expect(page.getByRole('heading', { name: 'dinkrishnamoorthy@gmail.com' })).toBeVisible();
    await page.getByRole('link', { name: 'dinkrishnamoorthy@gmail.com' }).isVisible();
    await page.getByRole('link', { name: 'Log out' }).isVisible();

   



});
