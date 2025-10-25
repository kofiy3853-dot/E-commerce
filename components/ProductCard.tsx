import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import Rating from './Rating';
import { useAuth } from '../hooks/useAuth';
import { useWishlist } from '../hooks/useWishlist';

const HeartIcon: React.FC<{ filled: boolean; className?: string }> = ({ filled, className = '' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${className}`} fill={filled ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
);

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { user } = useAuth();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const onWishlist = isInWishlist(product.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  return (
    <div className="bg-surface rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-2xl flex flex-col relative">
      {user && (
        <button
            onClick={handleWishlistToggle}
            className={`absolute top-3 right-3 z-10 p-1 rounded-full bg-white/70 hover:bg-white transition-colors
                        ${onWishlist ? 'text-red-500' : 'text-slate-400 hover:text-red-500'}`}
            aria-label={onWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
            <HeartIcon filled={onWishlist} />
        </button>
      )}
      <Link to={`/product/${product.id}`} className="block">
        <img className="w-full h-56 object-cover" src={product.imageUrl} alt={product.name} />
      </Link>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-on-surface mb-1 truncate">
          <Link to={`/product/${product.id}`} className="hover:text-primary transition-colors">{product.name}</Link>
        </h3>
        <p className="text-sm text-on-surface-secondary mb-2">{product.category}</p>
        <div className="flex items-center mb-2">
           <Rating rating={product.rating} />
           <span className="text-xs text-on-surface-secondary ml-2">({product.reviewCount} reviews)</span>
        </div>
        <div className="mt-auto flex justify-between items-center">
          <p className="text-xl font-bold text-primary">GH₵{product.price.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;