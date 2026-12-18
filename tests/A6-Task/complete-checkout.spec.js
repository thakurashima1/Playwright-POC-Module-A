
const { test, expect } = require('@playwright/test');

const { CartPage } = require('../../src/pages/CartPage');
const { CheckoutPage } = require('../../src/pages/CheckoutPage');

test.describe('A6 - Complete Full Checkout', () => {

    test('A6.1 - Complete checkout and verify order confirmation', async ({ page }) => {

        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        // Billing address test data
        const billingAddress = {
            country: 'India',
            postalCode: '160036',
            houseNumber: '12',
            street: 'Test Street',
            city: 'Chandigarh',
            state: 'Punjab'
        };

        // Step 1: Open homepage
        await cartPage.navigateToHome();

        // Step 2: Select Pliers
        await cartPage.selectProduct('Pliers');

        // Step 3: Add Pliers to cart
        await cartPage.addProductToCart(1);

        // Step 4: Return to homepage
        await cartPage.returnToHome();

        // Step 5: Select Hammer
        await cartPage.selectProduct('Hammer');

        // Step 6: Add Hammer to cart
        await cartPage.addProductToCart(2);

        // Step 7: Navigate to cart
        await cartPage.navigateToCart();

        // Step 8: Proceed to checkout
        await checkoutPage.proceedFromCart();

        // Step 9: Reuse authenticated A2 session
        await checkoutPage.signInIfRequired();

        // Step 10: Fill billing address
        await checkoutPage.fillBillingAddress(billingAddress);

        // Step 11: Proceed to payment
        await checkoutPage.proceedFromBillingAddress();

        // Step 12: Select Cash on Delivery
        await checkoutPage.selectCashOnDelivery();

        // Step 13: Check payment
        await checkoutPage.checkPayment();

        // Step 14: Verify payment success
        await checkoutPage.verifyPaymentSuccess();

        // Step 15: Confirm order
        await checkoutPage.confirmOrder();

        // Step 16: Verify order confirmation and invoice
        const invoice = await checkoutPage.verifyOrderConfirmation();

        expect(invoice).toMatch(/INV-\d+/);

        console.log('A6 completed successfully');
        console.log('Final invoice:', invoice);

    });

});
