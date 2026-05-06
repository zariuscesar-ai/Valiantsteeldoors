/**
 * Validates that all products in the list belong to the specified category.
 * @param {string} categoryId - The ID of the category to validate against
 * @param {Array} products - The list of products to validate
 * @returns {Object} Validation result object
 */
export const validateCategoryProducts = (categoryId, products) => {
  if (!products || !Array.isArray(products)) {
    return { isValid: false, invalidCount: 0, invalidProducts: [] };
  }

  const invalidProducts = products.filter(
    (product) => !product.collections?.some((col) => col.collection_id === categoryId)
  );

  return {
    isValid: invalidProducts.length === 0,
    invalidCount: invalidProducts.length,
    invalidProducts,
  };
};

/**
 * Logs the results of a category product query.
 * @param {string} categoryId - The category ID or slug
 * @param {string} categoryName - The resolved category name
 * @param {number} productCount - Number of products returned
 * @param {Array} products - The returned products
 */
export const logCategoryQuery = (categoryId, categoryName, productCount, products = []) => {
  console.log(`Fetching products for category: ${categoryId}`);
  console.log(
    `Products returned: ${productCount} items with IDs: ${products.map((p) => p.id).join(', ')}`
  );
};

/**
 * Logs the validation result of the category filtering.
 * @param {string} categoryId - The category ID expected
 * @param {Object} validationResult - Result from validateCategoryProducts
 * @param {number} totalProducts - Total number of products checked
 */
export const logValidationResult = (categoryId, validationResult, totalProducts) => {
  console.log(`Validation status: ${validationResult.isValid ? 'PASS' : 'FAIL'}`);
  
  if (validationResult.isValid) {
    console.log(
      `Category validation: Expected category_id=${categoryId}, verified ${totalProducts} products match`
    );
  } else {
    console.error(
      `Validation failed: ${validationResult.invalidCount} products do not match category_id=${categoryId}`
    );
  }
};