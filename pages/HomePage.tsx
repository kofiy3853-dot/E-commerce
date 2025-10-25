import React, { useState, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import { MOCK_PRODUCTS } from '../constants';
import { Product } from '../types';

const categoryStructure = {
  'Apparel': ['Apparel - Outerwear', 'Apparel - Tops'],
  'Electronics': ['Electronics - Gaming', 'Electronics - Phones'],
  'Home Goods': ['Home Goods - Kitchenware'],
  'Art': ['Art - Paintings'],
  'Musical Instruments': ['Musical Instruments - Guitars'],
};

const HomePage: React.FC = () => {
  const [products] = useState(MOCK_PRODUCTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [condition, setCondition] = useState<Product['condition'] | 'All'>('All');
  const [sortOption, setSortOption] = useState('default');

  const conditions: Array<Product['condition'] | 'All'> = ['All', 'New', 'Used - Like New', 'Used - Good', 'Used - Fair'];

  const filteredProducts = useMemo(() => {
    let processedProducts = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = category === 'All' || product.category.startsWith(category);
      const matchesCondition = condition === 'All' || product.condition === condition;
      return matchesSearch && matchesCategory && matchesCondition;
    });

    switch (sortOption) {
      case 'price-asc':
        processedProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        processedProducts.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        processedProducts.sort((a, b) => b.rating - a.rating);
        break;
      case 'default':
      default:
        break;
    }

    return processedProducts;
  }, [products, searchTerm, category, condition, sortOption]);

  return (
    <div>
      <div className="text-center mb-12 bg-surface p-8 rounded-lg shadow-sm">
        <h1 className="text-4xl font-extrabold text-on-surface tracking-tight sm:text-5xl">Find Your Next Treasure</h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-on-surface-secondary">Browse thousands of unique items from sellers around the world.</p>
      </div>

      <div className="bg-surface p-4 rounded-lg shadow-sm mb-8 sticky top-16 z-40">
        <div className="flex flex-col md:grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary md:col-span-2 lg:col-span-1"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-white"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            {Object.entries(categoryStructure).map(([mainCat, subCats]) => (
              <optgroup key={mainCat} label={mainCat}>
                <option value={mainCat}>All {mainCat}</option>
                {subCats.map(subCat => (
                  <option key={subCat} value={subCat}>
                    {subCat.split(' - ')[1]}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
           <select
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-white"
            value={condition}
            onChange={(e) => setCondition(e.target.value as Product['condition'] | 'All')}
          >
            {conditions.map(cond => (
              <option key={cond} value={cond}>{cond === 'All' ? 'All Conditions' : cond}</option>
            ))}
          </select>
          <select
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-white"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="default">Sort by: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Rating: High to Low</option>
          </select>
        </div>
      </div>
      
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <p className="text-xl text-on-surface-secondary">No products found. Try adjusting your search or filters!</p>
        </div>
      )}
    </div>
  );
};

export default HomePage;