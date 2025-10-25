import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { MOCK_ORDERS } from '../constants';
import { Order } from '../types';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const ChevronDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
)

const OrderHistoryPage: React.FC = () => {
  const { user } = useAuth();
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  
  const myOrders = MOCK_ORDERS.filter(order => order.userId === user?.id);

  if (!user) {
    return <div className="text-center py-10">Please log in to see your order history.</div>;
  }
  
  const handleToggleDetails = (orderId: string) => {
    setExpandedOrderId(currentId => (currentId === orderId ? null : orderId));
  };
  
  const getStatusColor = (status: Order['status']) => {
    switch (status) {
        case 'Delivered': return 'bg-green-100 text-green-800';
        case 'Shipped': return 'bg-blue-100 text-blue-800';
        case 'Processing': return 'bg-yellow-100 text-yellow-800';
        default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-on-surface mb-8">Your Order History</h1>
      {myOrders.length === 0 ? (
        <div className="text-center py-10 bg-surface rounded-lg shadow-md">
          <p className="text-xl text-on-surface-secondary">You haven't placed any orders yet.</p>
          <Link to="/">
            <Button className="mt-4">Start Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {myOrders.map(order => {
            const isExpanded = expandedOrderId === order.id;
            return (
              <div key={order.id} className="bg-surface rounded-lg shadow-md transition-all duration-300">
                <div 
                  className="p-4 sm:p-6 cursor-pointer"
                  onClick={() => handleToggleDetails(order.id)}
                  aria-expanded={isExpanded}
                  aria-controls={`details-${order.id}`}
                >
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                    <div className="flex items-center">
                       <span className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                         <ChevronDownIcon />
                       </span>
                       <p className="font-semibold text-lg ml-2">Order #{order.id}</p>
                    </div>
                    <div className="mt-2 sm:mt-0 flex items-center justify-between">
                       <p className="text-sm text-on-surface-secondary sm:hidden">Placed on {order.date}</p>
                       <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                   <div className="hidden sm:flex justify-between items-center mt-1 text-sm text-on-surface-secondary">
                        <p>Placed on {order.date}</p>
                        <p>Total: <span className="font-bold text-on-surface">GH₵{order.total.toFixed(2)}</span></p>
                   </div>
                </div>

                {isExpanded && (
                   <div id={`details-${order.id}`} className="px-4 sm:px-6 pb-6 border-t animate-fade-in">
                      <div className="space-y-4 mt-4">
                        <h3 className="font-semibold text-md text-on-surface">Items in this order:</h3>
                        {order.items.map(item => (
                          <div key={item.id} className="flex items-center">
                            <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded-md mr-4"/>
                            <div>
                              <Link to={`/product/${item.id}`} className="font-semibold hover:text-primary">{item.name}</Link>
                              <p className="text-sm text-on-surface-secondary">Quantity: {item.cartQuantity}</p>
                            </div>
                            <p className="ml-auto font-medium">GH₵{item.price.toFixed(2)}</p>
                          </div>
                        ))}
                      </div>
                      <div className="mt-6 pt-4 border-t">
                          <h3 className="font-semibold text-md text-on-surface mb-2">Shipping Details</h3>
                          <p className="text-sm text-on-surface-secondary">
                            Tracking Number: <span className="font-medium text-on-surface">{order.trackingNumber}</span>
                          </p>
                           <a href={order.trackingUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline font-medium">
                                Track Package &rarr;
                           </a>
                      </div>
                   </div>
                )}

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OrderHistoryPage;