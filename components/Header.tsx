import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import Button from './Button';

const ShoppingCartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
    </svg>
);

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);


const Header: React.FC = () => {
    const { itemCount } = useCart();
    const { user, logout, isLoading } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const [isProfileOpen, setIsProfileOpen] = React.useState(false);

    const navLinkClasses = "text-on-surface-secondary hover:text-primary transition-colors py-2 block md:py-0";
    const mobileNavLinkClasses = "text-lg text-on-surface-secondary hover:text-primary transition-colors py-3 block";

    return (
        <header className="bg-surface shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="text-2xl font-bold text-primary">
                        MarketAI
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link to="/" className={navLinkClasses}>Home</Link>
                        <Link to="/sell" className={navLinkClasses}>Sell</Link>
                        <Link to="/contact" className={navLinkClasses}>Contact</Link>
                        {user && <Link to="/messages" className={navLinkClasses}>Messages</Link>}
                    </nav>

                    {/* Icons and Auth */}
                    <div className="flex items-center space-x-4">
                        <Link to="/cart" className="relative text-on-surface-secondary hover:text-primary transition-colors">
                            <ShoppingCartIcon />
                            {itemCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-secondary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                    {itemCount}
                                </span>
                            )}
                        </Link>

                        {/* Desktop Auth */}
                        <div className="hidden md:flex items-center space-x-2">
                            {!isLoading && (
                                user ? (
                                    <div className="relative">
                                        <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="flex items-center space-x-2 text-on-surface-secondary hover:text-primary">
                                            <UserIcon />
                                            <span>{user.name}</span>
                                        </button>
                                        {isProfileOpen && (
                                            <div className="absolute right-0 mt-2 w-48 bg-surface rounded-md shadow-lg py-1 z-50 ring-1 ring-black ring-opacity-5" onMouseLeave={() => setIsProfileOpen(false)}>
                                                {user.isAdmin && <Link to="/admin" className="block px-4 py-2 text-sm text-primary font-bold hover:bg-slate-100">Admin Dashboard</Link>}
                                                <Link to="/profile" className="block px-4 py-2 text-sm text-on-surface-secondary hover:bg-slate-100">My Profile</Link>
                                                <Link to="/orders" className="block px-4 py-2 text-sm text-on-surface-secondary hover:bg-slate-100">My Orders</Link>
                                                <Link to="/wishlist" className="block px-4 py-2 text-sm text-on-surface-secondary hover:bg-slate-100">My Wishlist</Link>
                                                <button onClick={() => { logout(); setIsProfileOpen(false); }} className="block w-full text-left px-4 py-2 text-sm text-on-surface-secondary hover:bg-slate-100">
                                                    Logout
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <>
                                        <Link to="/login"><Button variant="ghost" size="sm">Login</Button></Link>
                                        <Link to="/register"><Button variant="primary" size="sm">Register</Button></Link>
                                    </>
                                )
                            )}
                        </div>
                         {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-on-surface-secondary hover:text-primary">
                                {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

             {/* Mobile Navigation */}
            {isMenuOpen && (
                <div className="md:hidden bg-surface absolute top-16 left-0 w-full shadow-lg z-40 px-4 pt-2 pb-4">
                    <nav className="flex flex-col space-y-2">
                        <Link to="/" className={mobileNavLinkClasses} onClick={() => setIsMenuOpen(false)}>Home</Link>
                        <Link to="/sell" className={mobileNavLinkClasses} onClick={() => setIsMenuOpen(false)}>Sell</Link>
                         <Link to="/contact" className={mobileNavLinkClasses} onClick={() => setIsMenuOpen(false)}>Contact</Link>
                        
                        <div className="pt-4 border-t border-slate-200">
                             {!isLoading && (
                                user ? (
                                    <div className="space-y-3">
                                        <p className="text-lg font-semibold text-on-surface">Hi, {user.name}</p>
                                        {user.isAdmin && <Link to="/admin" className={`${mobileNavLinkClasses} text-primary font-bold`} onClick={() => setIsMenuOpen(false)}>Admin Dashboard</Link>}
                                        <Link to="/profile" className={mobileNavLinkClasses} onClick={() => setIsMenuOpen(false)}>My Profile</Link>
                                        <Link to="/orders" className={mobileNavLinkClasses} onClick={() => setIsMenuOpen(false)}>My Orders</Link>
                                        <Link to="/wishlist" className={mobileNavLinkClasses} onClick={() => setIsMenuOpen(false)}>My Wishlist</Link>
                                        <Link to="/messages" className={mobileNavLinkClasses} onClick={() => setIsMenuOpen(false)}>Messages</Link>
                                        <Button onClick={() => { logout(); setIsMenuOpen(false); }} variant="ghost" className="w-full text-left justify-start">Logout</Button>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        <Link to="/login" onClick={() => setIsMenuOpen(false)}><Button variant="ghost" className="w-full">Login</Button></Link>
                                        <Link to="/register" onClick={() => setIsMenuOpen(false)}><Button variant="primary" className="w-full">Register</Button></Link>
                                    </div>
                                )
                            )}
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;