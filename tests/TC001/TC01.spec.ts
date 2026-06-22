//Launch the application
import { test, expect } from '@playwright/test';

test('User Registration', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    await expect(page).toHaveTitle(/Demo Web Shop/);
    await page.getByRole('link', { name: 'Register' }).click();
    await expect(page.getByRole('heading', { name: 'Register' })).toBeVisible();
    await page.locator("#gender-male").check();
    await page.locator("#FirstName").fill('John');
    await page.locator("#LastName").fill('Doe');
    await page.locator("#Email").fill('testuser@test.com');
    await page.locator("#Password").fill('Test@1234');
    await page.locator("#ConfirmPassword").fill('Test@1234');
    // await page.locator("#register-button").click();
    await page.getByRole("button",{name: "Register"}).click();
    console.log('Your registration completed')










});