
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CartPage } from './pages/CartPage';
import { ThankYouPage } from './pages/ThankYouPage';
import { CartProvider } from './context/CartContext';

const App: React.FC = () => {
    return (
        <CartProvider>
            <HashRouter>
                <div className="flex flex-col min-h-screen">
                    <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-white focus:text-black">
                        Skip to main content
                    </a>
                    <Navbar />
                    <main id="main-content" className="flex-grow">
                        <Routes>
                            <Route path="/" element={<HomePage />} />
                            <Route path="/products" element={<ProductsPage />} />
                            <Route path="/about" element={<AboutPage />} />
                            <Route path="/contact" element={<ContactPage />} />
                            <Route path="/cart" element={<CartPage />} />
                            <Route path="/thankyou/:orderId" element={<ThankYouPage />} />
                        </Routes>
                    </main>
                    <Footer />
                </div>
            </HashRouter>
        </CartProvider>
    );
};

export default App;
