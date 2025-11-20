
import React, { useState } from 'react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { ProductModal } from './ProductModal';

interface ProductCardProps {
    product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const { dispatch } = useCart();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.stopPropagation();
        dispatch({ type: 'ADD_ITEM', payload: product });
        // Can add a toast notification here
    };
    
    return (
        <>
            <div 
                className="group bg-white rounded-lg shadow-md overflow-hidden cursor-pointer flex flex-col transition-all duration-300 hover:shadow-xl"
                onClick={() => setIsModalOpen(true)}
            >
                <div className="relative overflow-hidden aspect-square">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                </div>
                <div className="p-4 flex flex-col flex-grow">
                    <h3 className="text-lg font-serif font-bold text-brand-dark truncate">{product.name}</h3>
                    <p className="text-sm text-gray-600 mb-2 flex-grow">{product.shortDescription}</p>
                    <p className="text-lg font-bold text-brand-accent mb-4">₹{product.price.toFixed(2)}</p>
                    <button 
                        onClick={handleAddToCart}
                        className="w-full mt-auto bg-brand-secondary hover:bg-brand-accent text-white font-bold py-2 px-4 rounded-full transition-colors duration-300"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
            {isModalOpen && <ProductModal product={product} onClose={() => setIsModalOpen(false)} />}
        </>
    );
};
