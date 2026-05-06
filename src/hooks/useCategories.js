import { useState } from 'react';

export const useCategories = () => {
  const [categories] = useState([]);
  const [loading] = useState(false);
  const [error] = useState(null);

  const getCategoryByName = () => {
    return null;
  };

  return { categories, loading, error, getCategoryByName };
};