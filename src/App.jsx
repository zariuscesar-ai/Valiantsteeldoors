import React, { useState } from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { CartProvider } from '@/hooks/useCart';
import ScrollToTop from '@/components/ScrollToTop';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ShoppingCart from '@/components/ShoppingCart';

import HomePage from '@/pages/HomePage';
import SuccessPage from '@/pages/SuccessPage';
import ProductDetailPage from '@/pages/ProductDetailPage';
import ShopPage from '@/pages/ShopPage';
import CategoryPage from '@/pages/CategoryPage';
import EntranceDoorsPage from '@/pages/EntranceDoorsPage';
import ReinforcedEntranceDoorsPage from '@/pages/ReinforcedEntranceDoorsPage';
import ClassicStyleDoorsPage from '@/pages/ClassicStyleDoorsPage';
import InteriorPartitionsPage from '@/pages/InteriorPartitionsPage';
import VaultDoorsPage from '@/pages/VaultDoorsPage';
import CustomDesignsPage from '@/pages/CustomDesignsPage';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <Header setIsCartOpen={setIsCartOpen} />
        <ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
        <main className="min-h-screen flex flex-col">
          <Routes>
            <Route path="/" element={<HomePage />} />
            
            {/* Category pages use strict filtering - only products matching category_id are displayed */}
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/category/:categoryId" element={<CategoryPage />} />
            <Route path="/category/slug/:categoryId" element={<CategoryPage />} />
            
            <Route path="/success" element={<SuccessPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            
            {/* Legacy/Specific category routes */}
            <Route path="/entrance-doors" element={<EntranceDoorsPage />} />
            <Route path="/reinforced-entrance-doors" element={<ReinforcedEntranceDoorsPage />} />
            <Route path="/classic-style-doors" element={<ClassicStyleDoorsPage />} />
            <Route path="/interior-partitions" element={<InteriorPartitionsPage />} />
            <Route path="/vault-doors" element={<VaultDoorsPage />} />
            <Route path="/custom-designs" element={<CustomDesignsPage />} />
            
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </CartProvider>
  );
}

export default App;