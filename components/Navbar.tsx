import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCartIcon, MenuIcon, XIcon } from './icons';

// Define the logo path based on the public/images folder
const LOGO_PATH = '/images/logo.png';

export const Navbar: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [hasScrolled, setHasScrolled] = useState(false);
    const { state } = useCart();
    const cartItemCount = state.items.reduce((acc, item) => acc + item.quantity, 0);

    useEffect(() => {
        const handleScroll = () => {
            setHasScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinkClasses = "text-brand-text hover:text-brand-accent transition-colors duration-300";
    const activeLinkClasses = "text-brand-accent font-bold";

    const navLinks = (
        <>
            <NavLink to="/" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>Home</NavLink>
            <NavLink to="/products" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>Products</NavLink>
            <NavLink to="/about" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>About</NavLink>
            <NavLink to="/contact" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>Contact</NavLink>
        </>
    );

    return (
        <header className={`sticky top-0 z-50 bg-brand-light transition-shadow duration-300 ${hasScrolled ? 'shadow-lg' : ''}`}>
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                <NavLink to="/" className="flex items-center space-x-2">
                    {/* 🛠️ REPLACED TEXT WITH LOGO IMAGE */}
                    <img 
                        src={LOGO_PATH} 
                        alt="Kiswat Creations Logo" 
                        className="h-8 w-auto" // Adjust h-8 (height) as needed for size
                    />
                    <span className="hidden md:block text-sm text-brand-text/70 italic">Elegance Redefined</span>
                </NavLink>

                <div className="hidden md:flex items-center space-x-6">
                    {navLinks}
                </div>
                
                <div className="flex items-center space-x-4">
                    <NavLink to="/cart" className="relative">
                        <ShoppingCartIcon className="h-6 w-6 text-brand-dark hover:text-brand-accent" />
                        {cartItemCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-brand-accent text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                {cartItemCount}
                            </span>
                        )}
                    </NavLink>
                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Open menu">
                            {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'} bg-brand-light/95 backdrop-blur-sm absolute w-full`}>
                <div className="flex flex-col items-center space-y-4 py-4" onClick={() => setIsMenuOpen(false)}>
                    {navLinks}
                </div>
            </div>
        </header>
    );
};