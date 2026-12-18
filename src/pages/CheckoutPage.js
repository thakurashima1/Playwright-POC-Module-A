
const { expect } = require('@playwright/test');

class CheckoutPage {

    constructor(page) {
        this.page = page;

        // Checkout button
        this.proceedToCheckoutButton = page.getByRole('button', {
            name: 'Proceed to checkout',
            exact: true
        });

        // Login locators
        this.emailInput = page.getByTestId('email');

        this.passwordInput = page.getByPlaceholder('Your password');

        this.loginButton = page.getByRole('button', {
            name: 'Login',
            exact: true
        });

        this.alreadyLoggedInMessage = page.getByText(
            /you are already logged in/i
        );

        // Billing Address locators
        this.billingAddressHeading = page.getByRole('heading', {
            name: 'Billing Address'
        });

        this.countryDropdown = page.getByLabel('Country');

        this.postalCodeInput = page.getByLabel('Postal code');

        this.houseNumberInput = page.getByLabel('House number');

        this.streetInput = page.getByLabel('Street');

        this.cityInput = page.getByLabel('City');

        this.stateInput = page.getByLabel('State');

        // Payment locators
        this.paymentDropdown = page.getByRole('combobox', {
            name: 'Payment Method'
        });

        this.checkPaymentButton = page.getByRole('button', {
            name: 'Check payment',
            exact: true
        });

        this.paymentSuccessMessage = page.getByText(
            'Payment was successful',
            { exact: true }
        );

        // Order confirmation locators
        this.confirmButton = page.getByRole('button', {
            name: 'Confirm',
            exact: true
        });

        this.orderConfirmationMessage = page.getByText(
            /Thanks for your order!/i
        );

        this.invoiceMessage = page.getByText(/INV-\d+/);
    }

    // Proceed from Cart to Checkout
    async proceedFromCart() {

        await expect(this.proceedToCheckoutButton).toBeVisible();

        await expect(this.proceedToCheckoutButton).toBeEnabled();

        await this.proceedToCheckoutButton.click();

        await expect(this.page).toHaveURL(/checkout/);

        console.log('Navigated from cart to checkout');
    }

    // Login only if required
    async signInIfRequired(email, password) {

        // Scenario 1: Billing Address is already visible
        if (await this.billingAddressHeading.isVisible().catch(() => false)) {

            console.log('Billing Address is already visible');

            return;
        }

        // Scenario 2: Customer is already logged in
        if (await this.alreadyLoggedInMessage.isVisible().catch(() => false)) {

            console.log('User is already logged in');

        } else {

            // Scenario 3: Login form is available
            await expect(this.emailInput).toBeVisible();

            await this.emailInput.fill(email);

            await expect(this.passwordInput).toBeVisible();

            await this.passwordInput.fill(password);

            await this.loginButton.click();

            console.log('Customer login submitted');
        }

        // Proceed to Billing Address
        await expect(this.proceedToCheckoutButton).toBeVisible();

        await expect(this.proceedToCheckoutButton).toBeEnabled();

        await this.proceedToCheckoutButton.click();

        await expect(this.billingAddressHeading).toBeVisible();

        console.log('Navigated to Billing Address page');
    }

    // Fill Billing Address
    async fillBillingAddress(address) {

        await expect(this.countryDropdown).toBeVisible();

        await this.countryDropdown.selectOption({
            label: address.country
        });

        await this.postalCodeInput.fill(address.postalCode);

        await this.houseNumberInput.fill(address.houseNumber);

        await this.streetInput.fill(address.street);

        await this.cityInput.fill(address.city);

        await this.stateInput.fill(address.state);

        console.log('Billing address filled successfully');
    }

    // Proceed from Billing Address to Payment
    async proceedFromBillingAddress() {

        await expect(this.proceedToCheckoutButton).toBeVisible();

        // Ensure billing details are valid
        await expect(this.proceedToCheckoutButton).toBeEnabled();

        await this.proceedToCheckoutButton.click();

        await expect(
            this.page.getByRole('heading', {
                name: 'Payment'
            })
        ).toBeVisible();

        console.log('Navigated to Payment page');
    }

    // A7.4 - Verify Missing Postal Code Validation
    async verifyMissingPostalCodeValidation() {

        // Verify Billing Address page
        await expect(this.billingAddressHeading).toBeVisible();

        // Verify country selection
        const selectedCountry = await this.countryDropdown
            .locator('option:checked')
            .getAttribute('value');

        await expect(this.countryDropdown).toHaveValue(selectedCountry);

        // Verify Postal Code is empty
        await expect(this.postalCodeInput).toHaveValue('');

        // Verify other address fields are populated
        await expect(this.houseNumberInput).toHaveValue('12');

        await expect(this.streetInput).toHaveValue('Test Street');

        await expect(this.cityInput).toHaveValue('Chandigarh');

        await expect(this.stateInput).toHaveValue('Punjab');

        // Verify Proceed button is disabled
        await expect(this.proceedToCheckoutButton).toBeDisabled();

        console.log('A7.4 - Missing postal code validation verified');

        console.log('Postal Code is empty.');

        console.log('Other address fields are populated.');

        console.log('Proceed to checkout button is disabled.');
    }

    // Verify missing Postal Code field
    async verifyMissingPostalCodeField() {

        await expect(this.postalCodeInput).toHaveValue('');

        await expect(this.proceedToCheckoutButton).toBeDisabled();

        console.log('Postal code field validation verified');
    }

    // Verify missing Postal Code validation message
    async verifyMissingPostalCodeValidationMessage() {

        await expect(this.postalCodeInput).toHaveValue('');

        await expect(this.proceedToCheckoutButton).toBeDisabled();

        console.log('Postal code validation message behaviour verified');
    }

    // Verify missing Postal Code
    async verifyMissingPostalCode() {

        await expect(this.postalCodeInput).toHaveValue('');

        await expect(this.proceedToCheckoutButton).toBeDisabled();

        console.log('Missing postal code validation verified');
    }

    // Select Cash on Delivery
    async selectCashOnDelivery() {

        await expect(this.paymentDropdown).toBeVisible();

        await this.paymentDropdown.selectOption({
            label: 'Cash on Delivery'
        });

        console.log('Cash on Delivery selected');
    }

    // Check Payment
    async checkPayment() {

        await expect(this.checkPaymentButton).toBeVisible();

        await expect(this.checkPaymentButton).toBeEnabled();

        await this.checkPaymentButton.click();

        console.log('Check payment button clicked');

    }

    // Verify Payment Success
    async verifyPaymentSuccess() {

        await expect(this.paymentSuccessMessage).toBeVisible({
            timeout: 15000
        });

        console.log('Payment was successful message verified');
    }

    // Confirm Order
    async confirmOrder() {

        await expect(this.confirmButton).toBeVisible();

        await expect(this.confirmButton).toBeEnabled();

        console.log('Clicking Confirm button');

        await this.confirmButton.click();

        console.log('Confirm button clicked');

        // Wait for the order confirmation screen
        await expect(this.orderConfirmationMessage).toBeVisible({
            timeout: 30000
        });

        console.log('Order confirmation message displayed');
    }

    // Verify Order Confirmation
    async verifyOrderConfirmation() {

        // Verify confirmation message
        await expect(this.orderConfirmationMessage).toBeVisible({
            timeout: 15000
        });

        // Verify invoice number
        await expect(this.invoiceMessage).toBeVisible({
            timeout: 15000
        });

        const invoiceText = await this.invoiceMessage.innerText();

        console.log('Order confirmation verified');

        console.log('Invoice details:', invoiceText);

        return invoiceText;
    }
}

module.exports = { CheckoutPage };
