
require('dotenv').config();

const { defineConfig } = require('@playwright/test');
const path = require('node:path');

const authFile = path.join(
    __dirname,
    'playwright',
    '.auth',
    'customer.json'
);

module.exports = defineConfig({

    testDir: './tests',

    timeout: 90000,

    expect: {
        timeout: 15000
    },

    reporter: 'html',

    fullyParallel: false,

    workers: 1,

    use: {
        baseURL: process.env.TOOLSHOP_BASE_URL,
        headless: false,
        trace: 'on-first-retry',
        testIdAttribute: 'data-test'
    },

    projects: [

        // A2 - Authentication setup
        {
            name: 'setup',
            testMatch: '**/A2-Task/A2-auth.setup.js'
        },

        // A2 - Reuse authenticated session
        {
            name: 'customer-tests',
            testMatch: '**/A2-Task/customer-session.spec.js',
            dependencies: ['setup'],
            use: {
                storageState: authFile
            }
        },

        // A1 - API registration and UI login
        {
            name: 'a1-toolshop',
            testMatch: '**/ToolShop/a1-register-api-login-ui.spec.js'
        },

        // A3 - Search and filters
        {
            name: 'a3-search-filter',
            testMatch: '**/A3-Task/search-filter.spec.js'
        },

        // A4 - Product sorting
        {
            name: 'a4-sort-products',
            testMatch: '**/A4-Task/sort-products.spec.js'
        },

        // A5 - Cart and quantity
        {
            name: 'a5-cart',
            testMatch: '**/A5-Task/cart-quantity-total.spec.js'
        },

        // A6 - Complete checkout using A2 authentication
        {
            name: 'a6-checkout',
            testMatch: '**/A6-Task/complete-checkout.spec.js',
            dependencies: ['setup'],
            use: {
                storageState: authFile
            }
        },

        // A7 - Checkout validation using A2 authentication
        {
            name: 'a7-checkout-validation',
            testMatch: '**/A7-Task/checkout-validation.spec.js',
            dependencies: ['setup'],
            use: {
                storageState: authFile
            }
        },

        // A8 - Parameterized login
        {
            name: 'a8-login',
            testMatch: '**/A8-Task/login-parameterized.spec.js'
        },

        // A9 - Products API
        {
            name: 'a9-api',
            testMatch: '**/A9-Task/products-api.spec.js',
            use: {
                baseURL: process.env.TOOLSHOP_API_URL
            }
        },

        // A10 - Mock products API
        {
            name: 'a10-mock-api',
            testMatch: '**/A10-Task/empty-products-mock.spec.js',
            use: {
                serviceWorkers: 'block'
            }
        }

    ]

});
