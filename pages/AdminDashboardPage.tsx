import React, { useState, useMemo } from 'react';
import { MOCK_USERS, MOCK_PRODUCTS, MOCK_ORDERS } from '../constants';
import { User, Product, Order } from '../types';
import Button from '../components/Button';
import { useNotification } from '../hooks/useNotification';
import { Link } from 'react-router-dom';

type Tab = 'users' | 'listings' | 'orders';

const ChevronDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

const AdminDashboardPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('users');
    const { addNotification } = useNotification();
    
    // In a real app, this data would be fetched and managed via an API.
    // For this demo, we use local state initialized from constants.
    const [users, setUsers] = useState<User[]>(MOCK_USERS);
    const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
    const [orders] = useState<Order[]>(MOCK_ORDERS);

    const stats = useMemo(() => ({
        totalUsers: users.length,
        totalListings: products.length,
        totalOrders: orders.length,
    }), [users, products, orders]);

    const handleToggleUserSuspension = (userId: string) => {
        let userName = '';
        let isNowSuspended: boolean | undefined = undefined;

        setUsers(prevUsers =>
            prevUsers.map(u => {
                if (u.id === userId) {
                    userName = u.name;
                    isNowSuspended = !u.isSuspended;
                    return { ...u, isSuspended: !u.isSuspended };
                }
                return u;
            })
        );
        
        if (isNowSuspended !== undefined) {
             addNotification(`User "${userName}" has been ${isNowSuspended ? 'suspended' : 'activated'}.`, 'success');
        }
    };

    const handleToggleListingSuspension = (productId: string) => {
        let productName = '';
        let isNowSuspended: boolean | undefined = undefined;

        setProducts(prevProducts =>
            prevProducts.map(p => {
                if (p.id === productId) {
                    productName = p.name;
                    isNowSuspended = !p.isSuspended;
                    return { ...p, isSuspended: !p.isSuspended };
                }
                return p;
            })
        );
        
        if (isNowSuspended !== undefined) {
            addNotification(`Product "${productName}" has been ${isNowSuspended ? 'suspended' : 'activated'}.`, 'success');
        }
    };
    
    const renderContent = () => {
        switch(activeTab) {
            case 'users':
                return <UserManagement users={users} onToggleSuspension={handleToggleUserSuspension} />;
            case 'listings':
                return <ListingManagement listings={products} onToggleSuspension={handleToggleListingSuspension} />;
            case 'orders':
                return <OrderManagement orders={orders} />;
            default:
                return null;
        }
    };

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-on-surface">Admin Dashboard</h1>
            
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Total Users" value={stats.totalUsers} />
                <StatCard title="Total Listings" value={stats.totalListings} />
                <StatCard title="Total Orders" value={stats.totalOrders} />
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                    <TabButton name="Users" tab="users" activeTab={activeTab} setActiveTab={setActiveTab} />
                    <TabButton name="Listings" tab="listings" activeTab={activeTab} setActiveTab={setActiveTab} />
                    <TabButton name="Orders" tab="orders" activeTab={activeTab} setActiveTab={setActiveTab} />
                </nav>
            </div>

            {/* Content Area */}
            <div className="bg-surface p-6 rounded-lg shadow-lg">
                {renderContent()}
            </div>
        </div>
    );
};

// Sub-components for better organization
const StatCard: React.FC<{title: string; value: number}> = ({ title, value }) => (
    <div className="bg-surface p-6 rounded-lg shadow-md">
        <h3 className="text-sm font-medium text-on-surface-secondary truncate">{title}</h3>
        <p className="mt-1 text-3xl font-semibold text-on-surface">{value}</p>
    </div>
);

const TabButton: React.FC<{name: string; tab: Tab; activeTab: Tab; setActiveTab: (tab: Tab) => void;}> = ({ name, tab, activeTab, setActiveTab}) => {
    const isActive = activeTab === tab;
    return (
        <button
            onClick={() => setActiveTab(tab)}
            className={`${isActive ? 'border-primary text-primary' : 'border-transparent text-on-surface-secondary hover:text-gray-700 hover:border-gray-300'}
            whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
        >
            {name}
        </button>
    )
};

const UserManagement: React.FC<{users: User[], onToggleSuspension: (id: string) => void}> = ({ users, onToggleSuspension }) => (
    <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
                <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
                {users.map(user => (
                    <tr key={user.id} className={user.isSuspended ? 'bg-gray-100 opacity-60' : ''}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.isAdmin ? <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Admin</span> : 'User'}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <Button 
                                variant={user.isSuspended ? 'primary' : 'danger'} 
                                size="sm" 
                                onClick={() => onToggleSuspension(user.id)} 
                                disabled={user.isAdmin}>
                                {user.isSuspended ? 'Activate' : 'Suspend'}
                            </Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const ListingManagement: React.FC<{listings: Product[], onToggleSuspension: (id: string) => void}> = ({ listings, onToggleSuspension }) => (
     <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
                <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Seller</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
                {listings.map(p => (
                    <tr key={p.id} className={p.isSuspended ? 'bg-gray-100 opacity-60' : ''}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{p.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{p.seller.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">GH₵{p.price.toFixed(2)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                           <Button 
                                variant={p.isSuspended ? 'primary' : 'danger'} 
                                size="sm" 
                                onClick={() => onToggleSuspension(p.id)}>
                                {p.isSuspended ? 'Activate' : 'Suspend'}
                            </Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const OrderManagement: React.FC<{orders: Order[]}> = ({ orders }) => {
    const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

    const handleToggleDetails = (orderId: string) => {
        setExpandedOrderId(currentId => (currentId === orderId ? null : orderId));
    };

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-12"></th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {orders.map(o => {
                        const isExpanded = expandedOrderId === o.id;
                        return (
                            <React.Fragment key={o.id}>
                                <tr onClick={() => handleToggleDetails(o.id)} className="cursor-pointer hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <span className={`transition-transform duration-300 inline-block ${isExpanded ? 'rotate-180' : ''}`}>
                                            <ChevronDownIcon />
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{o.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{o.userName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{o.date}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">GH₵{o.total.toFixed(2)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                            ${o.status === 'Delivered' ? 'bg-green-100 text-green-800' : 
                                              o.status === 'Shipped' ? 'bg-blue-100 text-blue-800' : 
                                              'bg-yellow-100 text-yellow-800'}`}>
                                            {o.status}
                                        </span>
                                    </td>
                                </tr>
                                {isExpanded && (
                                    <tr>
                                        <td colSpan={6} className="p-0">
                                            <div className="px-6 py-4 bg-slate-50">
                                                <h4 className="font-semibold text-md text-on-surface mb-3">Order Items:</h4>
                                                <div className="space-y-3">
                                                    {o.items.map(item => (
                                                        <div key={item.id} className="flex items-center p-2 rounded-md bg-white border">
                                                            <img src={item.imageUrl} alt={item.name} className="w-12 h-12 object-cover rounded-md mr-4"/>
                                                            <div className="flex-grow">
                                                                <Link to={`/product/${item.id}`} className="font-semibold hover:text-primary">{item.name}</Link>
                                                                <p className="text-sm text-on-surface-secondary">Qty: {item.cartQuantity}</p>
                                                            </div>
                                                            <p className="ml-auto font-medium text-sm">GH₵{(item.price * item.cartQuantity).toFixed(2)}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </React.Fragment>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

export default AdminDashboardPage;