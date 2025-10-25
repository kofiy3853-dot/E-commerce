import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from '../components/Button';
import { Order } from '../types';

const OrderConfirmationPage: React.FC = () => {
  const location = useLocation();
  const order = location.state?.order as Order | undefined;

  if (!order) {
    return (
      <div className="text-center py-16 bg-surface p-8 rounded-lg shadow-lg max-w-2xl mx-auto">
        <h1 className="mt-4 text-2xl font-bold text-on-surface">No order to display.</h1>
        <p className="mt-2 text-on-surface-secondary">
          If you've just placed an order, something may have gone wrong. Please check your order history.
        </p>
        <div className="mt-8">
          <Link to="/">
            <Button variant="primary">Go to Homepage</Button>
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = order.items.reduce((acc, item) => acc + item.price * item.cartQuantity, 0);
  const shipping = order.total - subtotal;

  return (
    <div className="max-w-3xl mx-auto">
        <div className="text-center py-10">
            <svg className="mx-auto h-16 w-16 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h1 className="mt-4 text-3xl font-extrabold text-on-surface">Thank You For Your Order!</h1>
            <p className="mt-2 text-on-surface-secondary">
                Your order <span className="font-semibold text-primary">#{order.id}</span> has been placed successfully.
            </p>
        </div>
        
        <div className="bg-surface p-6 rounded-lg shadow-lg mt-4">
            <h2 className="text-xl font-bold text-on-surface mb-4 border-b pb-2">Order Summary</h2>
            <div className="space-y-4">
                {order.items.map(item => (
                    <div key={item.id} className="flex items-center justify-between">
                        <div className="flex items-center">
                            <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded-md mr-4" />
                            <div>
                                <h3 className="font-semibold">{item.name}</h3>
                                <p className="text-sm text-on-surface-secondary">Qty: {item.cartQuantity}</p>
                            </div>
                        </div>
                        <p className="font-medium">GH₵{(item.price * item.cartQuantity).toFixed(2)}</p>
                    </div>
                ))}
            </div>
            <div className="mt-6 pt-4 border-t space-y-2">
                <div className="flex justify-between">
                    <span className="text-on-surface-secondary">Subtotal</span>
                    <span>GH₵{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-on-surface-secondary">Shipping</span>
                    <span>GH₵{shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>GH₵{order.total.toFixed(2)}</span>
                </div>
            </div>
        </div>

        <div className="mt-8 text-center">
            <Link to="/">
            <Button variant="primary">Continue Shopping</Button>
            </Link>
        </div>
    </div>
  );
};

export default OrderConfirmationPage;