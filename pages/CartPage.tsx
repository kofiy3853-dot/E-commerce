import React from 'react';
import { useCart } from '../hooks/useCart';
import Button from '../components/Button';
import { Link, useNavigate } from 'react-router-dom';

const CartPage: React.FC = () => {
  const { cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();
  const navigate = useNavigate();

  return (
    <div className="bg-surface p-6 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-on-surface mb-6">Your Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-xl text-on-surface-secondary mb-4">Your cart is empty.</p>
          <Link to="/">
            <Button variant="primary">Continue Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map(item => (
              <div key={item.id} className="flex items-center justify-between p-4 border rounded-md shadow-sm">
                <div className="flex items-center">
                  <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover rounded-md mr-4" />
                  <div>
                    <h2 className="font-semibold text-lg">{item.name}</h2>
                    <p className="text-sm text-on-surface-secondary">GH₵{item.price.toFixed(2)}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                   <input
                    type="number"
                    min="1"
                    value={item.cartQuantity}
                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                    className="w-16 text-center border rounded-md py-1"
                  />
                  <Button variant="danger" onClick={() => removeFromCart(item.id)}>Remove</Button>
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-1">
            <div className="bg-slate-50 p-6 rounded-lg border">
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
              <div className="flex justify-between mb-2">
                <span>Subtotal</span>
                <span>GH₵{totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Shipping</span>
                <span>GH₵5.00</span>
              </div>
               <div className="flex justify-between font-bold text-lg pt-2 mt-2 border-t">
                <span>Total</span>
                <span>GH₵{(totalPrice + 5.00).toFixed(2)}</span>
              </div>
              <Button className="w-full mt-6" onClick={() => navigate('/checkout')}>
                Proceed to Checkout
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;