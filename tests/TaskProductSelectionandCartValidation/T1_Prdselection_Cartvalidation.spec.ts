import { test, expect } from '@playwright/test';
import { ProductPage } from '../../Pages/T1_Prdselection_Cartvalidation.ts';
import {ProductTestdata } from '../../testdata.json'

test('Same Product Add to Cart', async ({ page }) => {

    const productPage = new ProductPage(page);

    await productPage.goto();

    const targetPrice = ProductTestdata.ProductPrice;

    // Add products
    const selectedProducts =
        await productPage.addProductByPrice(targetPrice);

    console.log('Selected Products:', selectedProducts);

    // Cart validation - product names
    const cartProducts =
        await productPage.getCartProductNames();

    console.log('Cart Products:', cartProducts);

    expect(cartProducts.sort())
        .toEqual(selectedProducts.sort());

    // Cart validation - price existence
    const cartPrices = await productPage.getCartPrices();

    expect(
        cartPrices.some(price =>
            price.replace(/\s/g, '')
                .includes(targetPrice.replace(/\s/g, ''))
        )
    ).toBeTruthy();

    // Quantity validation
    const totalQty = await productPage.getTotalQuantity();
    const badgeQty = await productPage.getCartBadgeCount();

    console.log('Total Qty:', totalQty);
    console.log('Badge Qty:', badgeQty);

    expect(totalQty).toBe(badgeQty);
    await page.screenshot({path:'screenshots/QuantityValidation.png'});

    // Subtotal validation
    const calculatedSubtotal =
        await productPage.getCalculatedSubtotal();

    const uiSubtotal =
        await productPage.getUISubtotal();

    console.log('Calculated:', calculatedSubtotal);
    console.log('UI:', uiSubtotal);

    expect(uiSubtotal).toBe(calculatedSubtotal);
    await page.screenshot({path:'screenshots/Calculationvalidation.png'});
});