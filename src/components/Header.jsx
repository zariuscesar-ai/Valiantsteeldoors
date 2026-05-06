import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart as CartIcon, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/hooks/useCart';
import { getCategories } from '@/api/EcommerceApi';

const Header = ({ setIsCartOpen }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [showCategories, setShowCategories] = useState(false);
  const { cartItems } = useCart();

  const itemCount = cartItems?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getCategories();
        if (response && response.categories) {
          setCategories(response.categories);
        }
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <header className="bg-background border-b border-border sticky top-0 z-40 shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center group transition-transform duration-300 hover:scale-105">
            <img 
              src="https://horizons-cdn.hostinger.com/ec9c2284-1863-45ce-9413-ee681c5b1637/f3096650cc5110866f8978f2b9c2a21b.jpg" 
              alt="Valiant Steel Doors & Designs Logo" 
              className="h-[50px] md:h-[60px] w-auto object-contain rounded-sm"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            <Link
              to="/"
              className={`text-sm font-bold uppercase tracking-wider transition-colors hover:text-primary ${
                location.pathname === '/' ? 'text-primary' : 'text-foreground'
              }`}
            >
              Home
            </Link>
            <Link
              to="/shop"
              className={`text-sm font-bold uppercase tracking-wider transition-colors hover:text-primary ${
                location.pathname === '/shop' ? 'text-primary' : 'text-foreground'
              }`}
            >
              Shop
            </Link>
            
            <div 
              className="relative"
              onMouseEnter={() => setShowCategories(true)}
              onMouseLeave={() => setShowCategories(false)}
            >
              <button 
                className={`flex items-center gap-1 text-sm font-bold uppercase tracking-wider transition-colors hover:text-primary ${
                  location.pathname.includes('/category/') ? 'text-primary' : 'text-foreground'
                }`}
              >
                Categories <ChevronDown className="h-4 w-4" />
              </button>
              
              <AnimatePresence>
                {showCategories && categories.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 w-56 bg-card border border-border shadow-lg rounded-md overflow-hidden z-50"
                  >
                    {categories.map((category) => (
                      <Link
                        key={category.id}
                        to={`/category/${category.id}`}
                        className="block px-4 py-3 text-sm text-foreground hover:bg-secondary hover:text-primary transition-colors border-b border-border/50 last:border-0"
                      >
                        {category.title}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          <div className="flex items-center gap-2 md:gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="relative text-foreground hover:bg-secondary"
              onClick={() => setIsCartOpen && setIsCartOpen(true)}
            >
              <CartIcon className="h-6 w-6" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {itemCount}
                </span>
              )}
            </Button>

            <Button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              variant="ghost"
              size="icon"
              className="lg:hidden text-foreground hover:bg-secondary"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-border bg-card"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`font-bold uppercase tracking-widest text-sm py-2 border-b border-border/50 transition-colors hover:text-primary ${
                  location.pathname === '/' ? 'text-primary' : 'text-foreground'
                }`}
              >
                Home
              </Link>
              <Link
                to="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className={`font-bold uppercase tracking-widest text-sm py-2 border-b border-border/50 transition-colors hover:text-primary ${
                  location.pathname === '/shop' ? 'text-primary' : 'text-foreground'
                }`}
              >
                Shop
              </Link>
              
              <div className="py-2 border-b border-border/50">
                <span className="font-bold uppercase tracking-widest text-sm text-muted-foreground mb-2 block">Categories</span>
                <div className="flex flex-col pl-4 gap-3 mt-2">
                  {categories.map((category) => (
                    <Link
                      key={category.id}
                      to={`/category/${category.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-sm transition-colors hover:text-primary ${
                        location.pathname === `/category/${category.id}` ? 'text-primary font-bold' : 'text-foreground'
                      }`}
                    >
                      {category.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;