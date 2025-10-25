import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import SellerDashboardPage from './pages/SellerDashboardPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ContactPage from './pages/ContactPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import UserProfilePage from './pages/UserProfilePage';
import MessagesPage from './pages/MessagesPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import WishlistPage from './pages/WishlistPage';
import { CartProvider } from './hooks/useCart';
import { AuthProvider } from './hooks/useAuth';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import { MessagingProvider } from './hooks/useMessaging';
import { NotificationProvider } from './hooks/useNotification';
import { WishlistProvider } from './hooks/useWishlist';

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <CartProvider>
          <MessagingProvider>
            <WishlistProvider>
              <HashRouter>
                <div className="flex flex-col min-h-screen">
                  <Header />
                  <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/product/:id" element={<ProductDetailPage />} />
                      <Route path="/login" element={<LoginPage />} />
                      <Route path="/register" element={<RegisterPage />} />
                      <Route path="/cart" element={<CartPage />} />
                      <Route path="/contact" element={<ContactPage />} />
                      
                      {/* Protected Routes */}
                      <Route path="/sell" element={<ProtectedRoute><SellerDashboardPage /></ProtectedRoute>} />
                      <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
                      <Route path="/orders" element={<ProtectedRoute><OrderHistoryPage /></ProtectedRoute>} />
                      <Route path="/profile" element={<ProtectedRoute><UserProfilePage /></ProtectedRoute>} />
                      <Route path="/messages" element={<ProtectedRoute><MessagesPage /></ProtectedRoute>} />
                      <Route path="/messages/:conversationId" element={<ProtectedRoute><MessagesPage /></ProtectedRoute>} />
                      <Route path="/wishlist" element={<ProtectedRoute><WishlistPage /></ProtectedRoute>} />
                      <Route path="/confirmation" element={<OrderConfirmationPage />} />

                      {/* Admin Route */}
                      <Route path="/admin" element={<AdminRoute><AdminDashboardPage /></AdminRoute>} />
                    </Routes>
                  </main>
                  <Footer />
                </div>
              </HashRouter>
            </WishlistProvider>
          </MessagingProvider>
        </CartProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;