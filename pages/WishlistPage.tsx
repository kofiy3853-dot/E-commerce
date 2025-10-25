import React, { useMemo } from 'react';
import { useWishlist } from '../hooks/useWishlist';
import { MOCK_PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const WishlistPage: React.FC = () => {
  const { wishlist } = useWishlist();

  const wishlistedProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(product => wishlist.includes(product.id));
  }, [wishlist]);

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-on-surface mb-8">Your Wishlist</h1>
      {wishlistedProducts.length === 0 ? (
        <div className="text-center py-16 bg-surface rounded-lg shadow-md">
          <p className="text-xl text-on-surface-secondary mb-4">Your wishlist is empty.</p>
          <p className="text-on-surface-secondary mb-6">Add items you love to your wishlist to save them for later.</p>
          <Link to="/">
            <Button variant="primary">Discover Products</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;