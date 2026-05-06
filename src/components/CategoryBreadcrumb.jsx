import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const CategoryBreadcrumb = ({ categoryName }) => {
  return (
    <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6 py-4 border-b border-border/50">
      <Link 
        to="/" 
        className="flex items-center hover:text-primary transition-colors"
        aria-label="Home"
      >
        <Home className="w-4 h-4 mr-1" />
        Home
      </Link>
      <ChevronRight className="w-4 h-4 text-border" />
      <Link 
        to="/shop" 
        className="hover:text-primary transition-colors"
      >
        Shop
      </Link>
      {categoryName && (
        <>
          <ChevronRight className="w-4 h-4 text-border" />
          <span className="text-foreground font-semibold tracking-wide">
            {categoryName}
          </span>
        </>
      )}
    </nav>
  );
};

export default CategoryBreadcrumb;