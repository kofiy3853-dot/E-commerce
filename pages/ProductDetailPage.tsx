import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MOCK_PRODUCTS, MOCK_COMMENTS } from '../constants';
import Button from '../components/Button';
import Rating from '../components/Rating';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { useMessaging } from '../hooks/useMessaging';
import { Comment, Product } from '../types';
import { useNotification } from '../hooks/useNotification';
import ProductCard from '../components/ProductCard';
import { explainProduct } from '../services/geminiService';
import { useWishlist } from '../hooks/useWishlist';

const COMMENTS_STORAGE_KEY = 'marketplace_comments';

// Helper to format time difference
const timeSince = (date: number) => {
  const seconds = Math.floor((Date.now() - date) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + " years ago";
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + " months ago";
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + " days ago";
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + " hours ago";
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + " minutes ago";
  return "just now";
};

const HeartIcon: React.FC<{ filled: boolean; className?: string }> = ({ filled, className = '' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${className}`} fill={filled ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
);

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const { startConversation } = useMessaging();
  const { addNotification } = useNotification();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(product?.imageUrl);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [aiExplanation, setAiExplanation] = useState('');
  const [isAiExplaining, setIsAiExplaining] = useState(false);

  const [comments, setComments] = useState<Comment[]>(() => {
    try {
        const storedComments = localStorage.getItem(COMMENTS_STORAGE_KEY);
        return storedComments ? JSON.parse(storedComments) : MOCK_COMMENTS;
    } catch (error) {
        console.error("Error parsing comments from localStorage", error);
        return MOCK_COMMENTS;
    }
  });

  const [newComment, setNewComment] = useState('');

  const onWishlist = product ? isInWishlist(product.id) : false;

  const handleWishlistToggle = () => {
    if (!product) return;
    if (onWishlist) {
        removeFromWishlist(product.id);
    } else {
        addToWishlist(product.id);
    }
  };

  const productComments = useMemo(() => {
    if (!product) return [];
    return comments
      .filter(c => c.productId === product.id)
      .sort((a, b) => b.timestamp - a.timestamp);
  }, [comments, product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return MOCK_PRODUCTS.filter(
      p => p.category === product.category && p.id !== product.id
    ).slice(0, 4);
  }, [product]);

  if (!product) {
    return <div className="text-center py-10">Product not found.</div>;
  }
  
  // Simulate multiple images for gallery effect
  const imageGallery = [product.imageUrl, 'https://picsum.photos/seed/gallery1/600/600', 'https://picsum.photos/seed/gallery2/600/600'];


  const handleAddToCart = () => {
    addToCart(product, quantity);
    addNotification(`${product.name} added to cart!`, 'success');
  };
  
  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };
  
  const handleMessageSeller = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    const initialMessage = `Hi, I'm interested in your product: "${product.name}".`;
    const conversationId = startConversation(product.seller.id, initialMessage);
    navigate(`/messages/${conversationId}`);
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !user) return;
    try {
        const commentToAdd: Comment = {
          id: `comment-${Date.now()}`,
          productId: product.id,
          userId: user.id,
          userName: user.name,
          userAvatarUrl: user.avatarUrl,
          text: newComment,
          timestamp: Date.now(),
        };
        
        const updatedComments = [...comments, commentToAdd];
        setComments(updatedComments);
        localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(updatedComments));
        setNewComment('');
        addNotification('Comment posted successfully!', 'success');
    } catch(error) {
        addNotification('Failed to post comment. Please try again.', 'error');
        console.error("Error posting comment:", error);
    }
  };

  const handleAskAi = async () => {
    if (!product) return;
    setIsAiModalOpen(true);
    setIsAiExplaining(true);
    setAiExplanation(''); // Clear previous explanation
    try {
      const explanation = await explainProduct(product);
      setAiExplanation(explanation);
    } catch (error) {
      addNotification('Failed to get AI explanation. Please try again.', 'error');
      setAiExplanation('Sorry, I was unable to generate an explanation at this time.');
    } finally {
      setIsAiExplaining(false);
    }
  };


  return (
    <div className="bg-surface p-4 sm:p-6 rounded-lg shadow-lg">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Image Gallery */}
        <div className="lg:col-span-3">
          <img src={selectedImage} alt={product.name} className="w-full h-auto object-cover rounded-lg shadow-md aspect-square" />
           <div className="flex space-x-2 mt-4">
              {imageGallery.map((img, index) => (
                <img 
                  key={index} 
                  src={img} 
                  alt={`${product.name} thumbnail ${index + 1}`} 
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 object-cover rounded-md cursor-pointer border-2 ${selectedImage === img ? 'border-primary' : 'border-transparent'}`} 
                />
              ))}
           </div>
        </div>

        {/* Product Details */}
        <div className="lg:col-span-2 flex flex-col">
          <div>
            <p className="text-sm text-on-surface-secondary mb-2 uppercase tracking-wide">{product.category}</p>
            <h1 className="text-4xl font-bold text-on-surface mb-3">{product.name}</h1>
            <div className="flex items-center mb-4">
              <Rating rating={product.rating} />
              <span className="text-sm text-on-surface-secondary ml-3">({product.reviewCount} reviews)</span>
            </div>
            <p className="text-on-surface-secondary mb-6 leading-relaxed">{product.description}</p>
          </div>

          <div className="space-y-2 text-sm text-on-surface-secondary mb-6">
            <p><span className="font-semibold text-on-surface">Condition:</span> {product.condition}</p>
            <p><span className="font-semibold text-on-surface">Available:</span> {product.quantity} units</p>
          </div>

          <p className="text-5xl font-extrabold text-primary mb-6">GH₵{product.price.toFixed(2)}</p>

          {/* Action Panel */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-4 mb-6">
              <div className="flex items-center space-x-4">
                <label htmlFor="quantity" className="font-semibold">Quantity:</label>
                <input
                  id="quantity"
                  type="number"
                  min="1"
                  max={product.quantity}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value)))}
                  className="w-20 px-3 py-1 border border-gray-300 rounded-md text-center focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                <Button onClick={handleAddToCart} size="large" variant="ghost" className="w-full">
                  Add to Cart
                </Button>
                <Button onClick={handleBuyNow} size="large" variant="primary" className="w-full">
                  Buy Now
                </Button>
              </div>
               {user && (
                <Button 
                    onClick={handleWishlistToggle} 
                    variant="ghost" 
                    size="large" 
                    className="w-full flex items-center justify-center gap-2"
                >
                    <HeartIcon filled={onWishlist} className={onWishlist ? 'text-red-500' : 'text-on-surface-secondary'}/>
                    {onWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                </Button>
               )}
               {user && user.id !== product.seller.id && (
                 <Button onClick={handleMessageSeller} variant="ghost" size="large" className="w-full">
                  Message Seller
                </Button>
              )}
               <Button onClick={handleAskAi} variant="secondary" size="large" className="w-full">
                ✨ Ask AI About This Product
              </Button>
          </div>
          
          {/* Seller Information */}
          <div className="mt-auto pt-6 border-t">
            <h3 className="text-lg font-semibold mb-3">Seller Information</h3>
            <div className="flex items-center">
              <img src={product.seller.avatarUrl} alt={product.seller.name} className="w-14 h-14 rounded-full mr-4"/>
              <div>
                <p className="font-semibold text-lg">{product.seller.name}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Comments Section */}
      <div className="mt-12 pt-8 border-t">
        <h2 className="text-2xl font-bold text-on-surface mb-6">Comments ({productComments.length})</h2>
        
        {user ? (
          <form onSubmit={handlePostComment} className="mb-8 p-4 bg-slate-50 rounded-lg">
            <div className="flex items-start space-x-4">
              <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full flex-shrink-0"/>
              <div className="flex-grow">
                 <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Share your thoughts..."
                  rows={3}
                  className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <div className="text-right mt-2">
                  <Button type="submit" disabled={!newComment.trim()}>Post Comment</Button>
                </div>
              </div>
            </div>
          </form>
        ) : (
          <p className="text-center text-on-surface-secondary mb-8 bg-slate-50 p-4 rounded-md">
            <Link to="/login" className="text-primary font-semibold hover:underline">Log in</Link> to post a comment.
          </p>
        )}

        <div className="space-y-6">
          {productComments.length > 0 ? (
            productComments.map(comment => (
              <div key={comment.id} className="flex items-start space-x-4">
                <img src={comment.userAvatarUrl} alt={comment.userName} className="w-10 h-10 rounded-full flex-shrink-0" />
                <div className="flex-grow">
                  <div className="flex items-baseline space-x-2">
                    <p className="font-semibold text-on-surface">{comment.userName}</p>
                    <p className="text-xs text-on-surface-secondary">{timeSince(comment.timestamp)}</p>
                  </div>
                  <p className="text-on-surface-secondary mt-1 bg-slate-50 p-3 rounded-md">{comment.text}</p>
                </div>
              </div>
            ))
          ) : (
             <p className="text-center text-on-surface-secondary py-4">Be the first to comment!</p>
          )}
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="mt-12 pt-8 border-t">
          <h2 className="text-2xl font-bold text-on-surface mb-6">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(relatedProduct => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </div>
      )}

      {/* AI Explanation Modal */}
      {isAiModalOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60]"
          onClick={() => setIsAiModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ai-modal-title"
        >
          <div 
            className="bg-surface rounded-lg shadow-2xl p-6 w-full max-w-lg mx-4"
            onClick={e => e.stopPropagation()} // Prevent closing when clicking inside modal
          >
            <div className="flex justify-between items-center border-b pb-3 mb-4">
              <h2 id="ai-modal-title" className="text-xl font-bold text-primary">AI Product Assistant</h2>
              <button onClick={() => setIsAiModalOpen(false)} className="text-on-surface-secondary hover:text-on-surface">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {isAiExplaining ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin-slow h-12 w-12 text-primary" role="status">
                  ✨
                </div>
                <p className="mt-4 text-on-surface-secondary">Our AI assistant is thinking...</p>
              </div>
            ) : (
              <div className="text-on-surface-secondary leading-relaxed">
                <p>{aiExplanation}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;