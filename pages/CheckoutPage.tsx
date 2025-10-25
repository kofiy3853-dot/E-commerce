import React from 'react';
import Button from '../components/Button';
import { useCart } from '../hooks/useCart';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Order } from '../types';

const CheckoutPage: React.FC = () => {
    const { totalPrice, clearCart, cartItems } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) {
            // This case should ideally be handled by ProtectedRoute, but as a safeguard:
            navigate('/login');
            return;
        }

        // Simulate creating an order object
        const newOrder: Order = {
            id: `ord_${Date.now()}`,
            userId: user.id,
            userName: user.name,
            date: new Date().toLocaleDateString(),
            total: totalPrice + 5.00, // Including mock shipping
            status: 'Processing',
            items: cartItems,
            trackingNumber: 'Pending',
            trackingUrl: '#',
        };

        // Pass the order details to the confirmation page
        navigate('/confirmation', { state: { order: newOrder } });
        
        // Clear the cart after "placing" the order
        clearCart();
    };
    
    if (cartItems.length === 0) {
        return (
            <div className="text-center py-10">
                <h1 className="text-2xl font-bold">Your cart is empty.</h1>
                <p className="mt-2 text-on-surface-secondary">You can't checkout without items.</p>
                <Button onClick={() => navigate('/')} className="mt-4">Go Shopping</Button>
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-on-surface mb-8 text-center">Checkout</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="bg-surface p-6 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Shipping Information</h2>
                    <form className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-on-surface-secondary">Full Name</label>
                            <input type="text" id="name" defaultValue={user?.name} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
                        </div>
                        <div>
                            <label htmlFor="address" className="block text-sm font-medium text-on-surface-secondary">Address</label>
                            <input type="text" id="address" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
                        </div>
                        <div>
                            <label htmlFor="city" className="block text-sm font-medium text-on-surface-secondary">City</label>
                            <input type="text" id="city" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
                        </div>
                    </form>
                </div>
                <div className="space-y-8">
                     <div className="bg-surface p-6 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Payment Details</h2>
                         <form className="space-y-4">
                            <div>
                                <label htmlFor="card" className="block text-sm font-medium text-on-surface-secondary">Card Number</label>
                                <input type="text" id="card" placeholder="**** **** **** 1234" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
                            </div>
                         </form>
                    </div>
                    <div className="bg-surface p-6 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-semibold mb-4">Order Summary</h2>
                         <div className="flex justify-between mb-2">
                            <span>Subtotal</span>
                            <span>GH₵{totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg pt-2 mt-2 border-t">
                            <span>Total</span>
                            <span>GH₵{(totalPrice + 5.00).toFixed(2)}</span>
                        </div>
                        <Button className="w-full mt-6" onClick={handleSubmit}>Place Order</Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;