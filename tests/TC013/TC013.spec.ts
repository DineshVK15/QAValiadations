import { test, expect } from '@playwright/test';
test('Login the application', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    await expect(page).toHaveTitle(/Demo Web Shop/);
    //Scroll down the page
    await page.evaluate(() => {
  window.scrollTo(0, document.body.scrollHeight);
});
await page.locator("#newsletter-email").fill('newsletter@test.com');
await page.locator("#newsletter-subscribe-button").click();
console.log('Thank you for signing up')
});

