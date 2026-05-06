import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Loader2 } from 'lucide-react';
import ProductsList from '@/components/ProductsList';
import { getProducts } from '@/api/EcommerceApi';

const ShopPage = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllProducts = async () => {
      console.log("ShopPage: Loading all products (no category filter)");
      try {
        setLoading(true);
        // Call getProducts() to fetch ALL products regardless of category_id
        // This implicitly includes products with null/undefined category_id
        const response = await getProducts();
        
        console.log(`ShopPage: Total products loaded: ${response.products.length}`);
        setAllProducts(response.products);
      } catch (error) {
        console.error("Failed to load all products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllProducts();
  }, []);

  return (
    <>
      <Helmet>
        <title>All Products - Valiant Steel Doors & Designs</title>
        <meta name="description" content="Browse our complete collection of premium steel doors and custom metalwork. Industrial-grade strength meets architectural elegance." />
      </Helmet>

      {/* Shop Header Area */}
      <div className="bg-gray-50 py-12 md:py-16 border-b border-gray-200">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            All Products
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our premium range of industrial-grade steel doors and custom metalwork, designed for ultimate security and timeless elegance. No filters applied.
          </p>
        </div>
      </div>

      {/* Products Grid - Passing preloaded unfiltered array */}
      <div className="container mx-auto px-4 py-12 md:py-16 min-h-[50vh]">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-16 w-16 text-primary animate-spin" />
          </div>
        ) : (
          <ProductsList preloadedProducts={allProducts} />
        )}
      </div>
    </>
  );
};

export default ShopPage;