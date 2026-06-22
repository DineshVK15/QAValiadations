import { test, expect } from '@playwright/test';

test('Login the application', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    await expect(page).toHaveTitle(/Demo Web Shop/);
    const login = page.locator('.ico-login').click();
    await page.locator('[name="Email"]').fill('dinkrishnamoorth@gmail.com');
    await page.locator('[name="Password"]').fill('Dinesh@01');
    await page.locator('[type="submit"]').nth(1).click();
    await expect(page.locator('.validation-summary-errors')).toContainText('Login was unsuccessful. Please correct the errors and try again.');
    await expect(page).toHaveURL(/.*login.*/);
    });