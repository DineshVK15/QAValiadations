import { test, expect } from '@playwright/test';
test('Login the application', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/books');
    await page.getByRole('heading', { name: 'Books' }).isVisible();
    await page.locator('#products-orderby').selectOption('Name: A to Z');
    const dropdown = page.locator('#products-orderby');
    const options = await dropdown.locator('option').allTextContents();
    expect(options).toContain('Name: A to Z');
    
    




});