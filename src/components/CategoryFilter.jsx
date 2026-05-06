import React from 'react';

const CategoryFilter = ({ activeCategory, onCategoryChange, categoryId }) => {
  // Modified to use a hardcoded semantic category mapping based on Task 1 requirements
  // This allows the filter to respect the custom semantic categories defined across the app
  
  const categories = [
    { id: 'reinforced', title: 'Reinforced Steel Doors' },
    { id: 'classic', title: 'Classic Style Doors' },
    { id: 'partition', title: 'Interior Partitions' },
    { id: 'custom', title: 'Custom Designs' }
  ];

  // Pre-filter mechanism if categoryId is provided specifically for this component
  const displayCategories = categoryId 
    ? categories.filter(c => c.id === categoryId) 
    : categories;

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      <h3 className="text-lg font-bold text-card-foreground mb-4 uppercase tracking-wider">
        Categories
      </h3>
      <ul className="space-y-2">
        {!categoryId && (
          <li>
            <button
              onClick={() => onCategoryChange(null)}
              className={`w-full flex items-center justify-between px-4 py-2 rounded-md transition-colors ${
                activeCategory === null
                  ? 'bg-primary text-primary-foreground font-semibold'
                  : 'text-muted-foreground hover:bg-secondary hover:text-secondary-foreground'
              }`}
            >
              <span>All Products</span>
            </button>
          </li>
        )}
        {displayCategories.map((category) => (
          <li key={category.id}>
            <button
              onClick={() => onCategoryChange(category.id)}
              className={`w-full flex items-center justify-between px-4 py-2 rounded-md transition-colors ${
                activeCategory === category.id
                  ? 'bg-primary text-primary-foreground font-semibold'
                  : 'text-muted-foreground hover:bg-secondary hover:text-secondary-foreground'
              }`}
            >
              <span className="text-left">{category.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoryFilter;