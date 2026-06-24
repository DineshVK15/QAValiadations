import { Page, Locator } from '@playwright/test';

/**
 * Page Object Model for the Shopping Cart Application.
 * Contains locators and reusable methods for product selection,
 * cart validation, quantity validation, and subtotal verification.
 */
export class ProductPage {
    readonly page: Page;

    // Product card displayed on the product listing page
    readonly productCards: Locator;

    // Product names displayed in the cart
    readonly cartProductNames: Locator;

    // Product prices displayed in the cart
    readonly cartPrices: Locator;

    // Product quantity information displayed in the cart
    readonly cartQuantities: Locator;

    // Cart badge displaying total item count
    readonly cartBadge: Locator;

    // Cart subtotal displayed in the checkout section
    readonly subtotal: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize all page locators
        this.productCards = page.locator('div[class*="sc-124al1g-2"]');
        this.cartProductNames = page.locator('.sc-11uohgb-2.elbkhN');
        this.cartPrices = page.locator('.sc-11uohgb-4.bnZqjD');
        this.cartQuantities = page.locator('.sc-11uohgb-3.gKtloF');
        this.cartBadge = page.locator('.sc-1h98xa9-3.VLMSP');
        this.subtotal = page.locator('.sc-1h98xa9-9.jzywDV');
    }

    /**
     * Navigate to the shopping cart application
     * and wait for the page to load completely.
     */
    async goto() {
        await this.page.goto('https://react-shopping-cart-67954.firebaseapp.com/products');
        await this.page.waitForLoadState('networkidle');
    }

    /**
     * Add all products matching the specified price.
     * Returns the names of the selected products.
     *
     * @param targetPrice Product price to search for
     * @returns Array of selected product names
     */
    async addProductByPrice(targetPrice: string): Promise<string[]> {
        const selectedProducts: string[] = [];

        const count = await this.productCards.count();

        for (let i = 0; i < count; i++) {
            const card = this.productCards.nth(i);
            const text = await card.innerText();

            if (text.includes(targetPrice)) {

                const lines = text.split('\n').filter(l => l.trim() !== '');

                selectedProducts.push(lines[1]);

                await card.getByRole('button', { name: 'Add to cart' }).click();
            }
        }

        return selectedProducts;
    }

    /**
     * Retrieve all product names currently displayed in the cart.
     *
     * @returns Array of cart product names
     */
    async getCartProductNames() {
        return await this.cartProductNames.allTextContents();
    }

    /**
     * Retrieve all product prices currently displayed in the cart.
     *
     * @returns Array of cart product prices
     */
    async getCartPrices() {
        return await this.cartPrices.allTextContents();
    }

    /**
     * Calculate the total quantity of all products in the cart.
     *
     * @returns Total quantity count
     */
    async getTotalQuantity(): Promise<number> {
        const items = await this.cartQuantities.allInnerTexts();

        let totalQuantity = 0;

        for (const item of items) {
            const qty = Number(item.match(/Quantity:\s*(\d+)/)?.[1] || 0);
            totalQuantity += qty;
        }

        return totalQuantity;
    }

    /**
     * Retrieve the cart badge count displayed at the top of the cart.
     *
     * @returns Cart badge count
     */
    async getCartBadgeCount(): Promise<number> {
        return Number(await this.cartBadge.textContent());
    }

    /**
     * Calculate subtotal by summing all product prices
     * displayed in the cart.
     *
     * @returns Calculated subtotal value
     */
    async getCalculatedSubtotal(): Promise<string> {
        const prices = await this.cartPrices.allTextContents();

        const cleaned = prices
            .map(p => Number(p.replace(/[^\d.]/g, '')))
            .filter(n => !isNaN(n));

        const total = cleaned.reduce((sum, p) => sum + p, 0);

        return total.toFixed(2);
    }

    /**
     * Retrieve the subtotal value displayed in the UI.
     *
     * @returns UI subtotal value
     */
    async getUISubtotal(): Promise<string | undefined> {
        const text = await this.subtotal.textContent();
        return text?.replace(/[^\d.]/g, '').trim();
    }
}