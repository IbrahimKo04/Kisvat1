import React from 'react';
import { Link } from 'react-router-dom';
import productsData from '../data/products.json' with { type: 'json' };
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';

// 1. UPDATED IMAGE PATHS: Using rida11.png and rida12.png and repeating them to fill four slots
const collectionImagePaths = [
    '/images/rida11.png', // Exclusive Ridas (11)
    '/images/rida12.png', // Bridal Wear (12)
    '/images/rida13.png', // Gifts & Decor (Repeated 11)
    '/images/rida14.png', // Daily Comfort (Repeated 12)
];

const featuredProducts = (productsData as Product[]).slice(0, 4);
const featuredCollections = ["Exclusive Ridas", "Bridal Wear", "Gifts & Decor", "Daily Comfort"];

export const HomePage: React.FC = () => {
    // Hero image path (assuming kiswat-store.png is in public/images/)
    const heroImagePath = '/images/kiswat-store.png';

    return (
        <div className="animate-fade-in">
            {/* Hero Section */}
            <section 
                className="relative h-[60vh] md:h-[70vh] bg-cover bg-center bg-no-repeat flex items-center justify-center" 
                style={{ backgroundImage: `url('${heroImagePath}')` }} 
            >
                <div className="absolute inset-0 bg-brand-dark opacity-60"></div>
                
                <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center text-brand-light z-10 
                               flex flex-col items-center justify-center h-full"> 
                    
                    <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4 drop-shadow-lg">
                        Discover Timeless Elegance
                    </h1>
                    <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto drop-shadow-md">
                        Handcrafted pieces that tell a story of tradition and grace.
                    </p>
                    <div className="space-x-4">
                        <Link to="/products" className="bg-brand-accent hover:bg-brand-dark text-white font-bold py-3 px-8 rounded-full transition duration-300">
                            Shop Now
                        </Link>
                        <Link to="/about" className="bg-brand-light hover:bg-brand-primary text-brand-dark font-bold py-3 px-8 rounded-full transition duration-300">
                            About Us
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Collections */}
            <section className="py-16 bg-brand-light">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-serif text-center mb-10 text-brand-dark">Our Collections</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                        {featuredCollections.map((collection, index) => (
                            <Link to="/products" key={index} className="group block text-center">
                                <div className="overflow-hidden rounded-lg">
                                    {/* Using rida11.png and rida12.png */}
                                    <img 
                                        src={collectionImagePaths[index]} 
                                        alt={collection} 
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                                    />
                                </div>
                                <h3 className="mt-4 text-lg font-serif text-brand-text group-hover:text-brand-accent transition-colors">{collection}</h3>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
            
            {/* Featured Products */}
            <section className="py-16 bg-brand-primary/20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-serif text-center mb-10 text-brand-dark">Featured Products</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {featuredProducts.map(product => (
                            // The ProductCard component uses the correct paths from your updated products.json
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                    <div className="text-center mt-12">
                        <Link to="/products" className="bg-brand-accent hover:bg-brand-dark text-white font-bold py-3 px-8 rounded-full transition duration-300">
                            View All Products
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};