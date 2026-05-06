import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Loader2, AlertCircle, ChevronRight, Home } from 'lucide-react';
import { getCategories, getProducts } from '@/api/EcommerceApi';
import ProductsList from '@/components/ProductsList';
import { validateCategoryProducts, logCategoryQuery, logValidationResult } from '@/utils/categoryValidation';

const CategoryPage = () => {
  const { categoryId } = useParams();
  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [validationStatus, setValidationStatus] = useState(null);

  useEffect(() => {
    const fetchCategoryAndProducts = async () => {
      console.log(`CategoryPage mounted with categoryId/slug: ${categoryId}`);
      
      try {
        setLoading(true);
        setError(null);
        
        // 1. Fetch all categories to find the match (simulating getCategoryByIdOrSlug)
        const categoriesResponse = await getCategories();
        const foundCategory = categoriesResponse.categories.find(
          c => c.id === categoryId || c.title.toLowerCase().replace(/\s+/g, '-') === categoryId
        );
        
        if (!foundCategory) {
          console.error(`Category not found: ${categoryId}`);
          setError("Category not found. Please check the URL or browse all products.");
          setLoading(false);
          return;
        }

        console.log(`Category lookup: ${categoryId} → found category ID: ${foundCategory.id}, name: ${foundCategory.title}`);
        console.log(`Category validation passed: ${foundCategory.title} (ID: ${foundCategory.id})`);
        setCategory(foundCategory);

        // 2. Fetch products and apply STRICT filtering (simulating getProductsByCategory)
        const productsResponse = await getProducts();
        
        // Strict filtering: only keep products that have a collection_id matching the found category
        const filteredProducts = productsResponse.products.filter(product => 
          product.collections?.some(collection => collection.collection_id === foundCategory.id)
        );

        console.log(`Products loaded: ${filteredProducts.length} items for category ${foundCategory.title}`);
        logCategoryQuery(foundCategory.id, foundCategory.title, filteredProducts.length, filteredProducts);

        // 3. Run validation utility to ensure absolute correctness
        const validation = validateCategoryProducts(foundCategory.id, filteredProducts);
        setValidationStatus(validation);
        logValidationResult(foundCategory.id, validation, filteredProducts.length);

        if (!validation.isValid) {
          throw new Error(`Validation failed: ${validation.invalidCount} products do not match category_id=${foundCategory.id}`);
        }

        if (filteredProducts.length === 0) {
          console.warn(`Category ${foundCategory.title} exists but has no products`);
        }

        setProducts(filteredProducts);
      } catch (err) {
        console.error(err);
        setError(err.message || "Failed to load category details");
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryAndProducts();
  }, [categoryId]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-20 flex justify-center items-center min-h-[50vh]">
        <Loader2 className="h-12 w-12 text-primary animate-spin" />
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="container mx-auto px-4 py-20 min-h-[50vh]">
        <div className="error-state-container">
          <AlertCircle className="h-16 w-16 text-destructive mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4 tracking-tight">Oops! Something went wrong.</h2>
          <p className="text-gray-600 mb-8 text-lg">{error}</p>
          <Link to="/shop" className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors">
            Browse All Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{category?.title || 'Category'} | Shop</title>
        <meta name="description" content={`Browse our strict selection of ${category?.title || 'products'}`} />
      </Helmet>

      <div className="bg-gray-50 py-12 md:py-16 border-b border-gray-200">
        <div className="container mx-auto px-4">
          {/* Breadcrumb Navigation */}
          <nav className="custom-breadcrumb mb-6">
            <Link to="/" className="breadcrumb-link"><Home size={16} className="mr-1" /> Home</Link>
            <ChevronRight size={14} className="breadcrumb-separator" />
            <Link to="/shop" className="breadcrumb-link">Shop</Link>
            <ChevronRight size={14} className="breadcrumb-separator" />
            <span className="breadcrumb-current">{category.title}</span>
          </nav>
          
          <div className="text-center md:text-left max-w-4xl">
            <h1 className="category-heading">{category.title}</h1>
            <p className="text-lg text-gray-600">
              Explore our curated collection of {category.title.toLowerCase()}.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 min-h-[50vh]">
        {/* Empty State vs Products */}
        {products.length === 0 ? (
          <div className="empty-state-container">
            <h3 className="empty-state-title">{category.title} has no products yet.</h3>
            <p className="empty-state-text">Check back later for updates to this collection.</p>
            <Link to="/shop" className="bg-white border-2 border-gray-200 text-gray-700 px-6 py-3 rounded-lg font-bold hover:border-gray-900 hover:text-gray-900 transition-all mt-6 inline-block">
              View All Products
            </Link>
          </div>
        ) : (
          <ProductsList preloadedProducts={products} />
        )}
      </div>
    </>
  );
};

export default CategoryPage;