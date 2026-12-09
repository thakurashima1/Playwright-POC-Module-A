
const { test, expect } = require('@playwright/test');
const { ProductSearchPage } = require('../../src/pages/ProductSearchPage');

test('A3 - Search Product and Apply Filters @regression', async ({ page }) => {


    const productSearchPage = new ProductSearchPage(page);

    await productSearchPage.navigate();

    console.log('Toolshop homepage opened');

   

    await productSearchPage.searchProduct('Leather toolbelt');

    console.log('Product search submitted');

   
    // STEP 4: VERIFY SEARCH RESULTS
    

    const searchResults =
        await productSearchPage.verifySearchResults('Leather toolbelt');

    const searchResultCount = await searchResults.count();

    expect(searchResultCount).toBeGreaterThan(0);

    console.log('Leather toolbelt found in search results');

   
    // STEP 5: APPLY CATEGORY FILTER
    

    await productSearchPage.applyCategoryFilter();

    console.log('Category filter applied: Tool Belts');

    
    // STEP 6: APPLY BRAND FILTER
    

    await productSearchPage.applyBrandFilter();

    console.log('Brand filter applied: ForgeFlex Tools');

    
    // STEP 7: VERIFY FILTERED PRODUCTS
   
    const filteredProducts =
        await productSearchPage.verifyFilteredProducts('Leather toolbelt');

    console.log('Filtered products:', filteredProducts);

    expect(filteredProducts.length).toBeGreaterThan(0);

    console.log('A3 - Product search and filters verified successfully');

});
