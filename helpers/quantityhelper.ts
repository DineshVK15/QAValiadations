import { Page } from '@playwright/test';
export async function getQuantities(
    page: Page
) {

    const items = await page
        .locator('.sc-11uohgb-3.gKtloF')
        .allInnerTexts();

    return items.map(item =>
        item.match(/Quantity:\s*(\d+)/)?.[1]
    );

}