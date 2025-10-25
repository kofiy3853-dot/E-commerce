import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useAuth } from './useAuth';
import { useNotification } from './useNotification';

interface WishlistContextType {
  wishlist: string[]; // Array of product IDs
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const { user } = useAuth();
  const { addNotification } = useNotification();

  // Load wishlist from localStorage when user changes
  useEffect(() => {
    if (user) {
      try {
        const storedWishlist = localStorage.getItem(`wishlist_${user.id}`);
        if (storedWishlist) {
          setWishlist(JSON.parse(storedWishlist));
        } else {
          setWishlist([]);
        }
      } catch (error) {
        console.error("Failed to parse wishlist from localStorage", error);
        setWishlist([]);
      }
    } else {
      // Clear wishlist when user logs out
      setWishlist([]);
    }
  }, [user]);

  const saveWishlist = (newWishlist: string[]) => {
    if (user) {
      setWishlist(newWishlist);
      localStorage.setItem(`wishlist_${user.id}`, JSON.stringify(newWishlist));
    }
  };

  const addToWishlist = (productId: string) => {
    if (!isInWishlist(productId)) {
      saveWishlist([...wishlist, productId]);
      addNotification('Added to your wishlist!', 'success');
    }
  };

  const removeFromWishlist = (productId: string) => {
    saveWishlist(wishlist.filter(id => id !== productId));
    addNotification('Removed from your wishlist.', 'info');
  };

  const isInWishlist = (productId: string) => {
    return wishlist.includes(productId);
  };

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};