
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import productsData from '../data/products.json' with { type: 'json' };
import { Product } from '../types';
import { PRODUCT_TAGS, SORT_OPTIONS } from '../constants';
import { useDebounce } from '../hooks/useDebounce';

const allProducts = productsData as Product[];

export const ProductsPage: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [sortOption, setSortOption] = useState('featured');
    
    const debouncedSearchTerm = useDebounce(searchTerm, 300);

    const handleTagClick = (tag: string) => {
        setSelectedTags(prev => 
            prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
        );
    };

    const clearFilters = () => {
        setSelectedTags([]);
        setSearchTerm('');
    };

    const filteredAndSortedProducts = useMemo(() => {
        let filtered = allProducts;

        if (debouncedSearchTerm) {
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
                p.shortDescription.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
            );
        }

        if (selectedTags.length > 0) {
            filtered = filtered.filter(p => 
                selectedTags.every(tag => p.tags.includes(tag))
            );
        }

        switch(sortOption) {
            case 'priceLowToHigh':
                return [...filtered].sort((a, b) => a.price - b.price);
            case 'priceHighToLow':
                return [...filtered].sort((a, b) => b.price - a.price);
            case 'newest': // Assuming IDs are chronological for now
                return [...filtered].reverse();
            case 'featured':
            default:
                return filtered;
        }
    }, [debouncedSearchTerm, selectedTags, sortOption]);

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-serif text-center mb-10 text-brand-dark">Our Products</h1>
            
            {/* Filters Toolbar */}
            <div className="mb-8 p-4 bg-white rounded-lg shadow-md space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-brand-accent focus:border-brand-accent"
                    />
                    <select
                        value={sortOption}
                        onChange={(e) => setSortOption(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-brand-accent focus:border-brand-accent"
                    >
                        {Object.entries(SORT_OPTIONS).map(([key, value]) => (
                            <option key={key} value={key}>{value}</option>
                        ))}
                    </select>
                     <button 
                        onClick={clearFilters}
                        className="w-full md:w-auto px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                    >
                        Clear All ({selectedTags.length})
                    </button>
                </div>
                <div className="flex flex-wrap gap-2">
                    {PRODUCT_TAGS.map(tag => (
                        <button
                            key={tag}
                            onClick={() => handleTagClick(tag)}
                            className={`px-3 py-1 text-sm rounded-full transition-colors ${selectedTags.includes(tag) ? 'bg-brand-accent text-white' : 'bg-brand-primary/50 text-brand-dark hover:bg-brand-secondary'}`}
                        >
                            {tag}
                        </button>
                    ))}
                </div>
            </div>

            {/* Products Grid */}
            {filteredAndSortedProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredAndSortedProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16">
                    <h2 className="text-2xl font-serif mb-4">No Products Found</h2>
                    <p className="text-brand-text/80 mb-6">Try adjusting your search or filters.</p>
                    <Link to="/" className="bg-brand-accent hover:bg-brand-dark text-white font-bold py-3 px-8 rounded-full transition duration-300">
                        Back to Home
                    </Link>
                </div>
            )}
        </div>
    );
};