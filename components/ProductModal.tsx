
import React, { useState, useEffect, useRef } from 'react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { XIcon } from './icons';

interface ProductModalProps {
    product: Product;
    onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
    const { dispatch } = useCart();
    const [quantity, setQuantity] = useState(1);
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            dispatch({ type: 'ADD_ITEM', payload: product });
        }
        onClose();
    };
    
    const handleOutsideClick = (e: React.MouseEvent) => {
        if (modalRef.current && e.target === modalRef.current) {
            onClose();
        }
    }

    return (
        <div 
            ref={modalRef}
            onClick={handleOutsideClick}
            className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4 animate-fade-in"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
        >
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row">
                <div className="md:w-1/2">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="md:w-1/2 p-8 flex flex-col">
                    <div className="flex justify-between items-start">
                        <h2 id="product-modal-title" className="text-3xl font-serif font-bold text-brand-dark">{product.name}</h2>
                        <button onClick={onClose} className="text-gray-500 hover:text-gray-800" aria-label="Close modal">
                            <XIcon className="h-6 w-6" />
                        </button>
                    </div>
                    <p className="text-2xl font-bold text-brand-accent my-4">₹{product.price.toFixed(2)}</p>
                    <p className="text-gray-700 leading-relaxed mb-6">{product.longDescription}</p>
                    <div className="flex items-center gap-4 mt-auto pt-4">
                        <input
                            type="number"
                            value={quantity}
                            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10)))}
                            className="w-20 p-2 border rounded-md text-center"
                            min="1"
                            aria-label="Quantity"
                        />
                        <button
                            onClick={handleAddToCart}
                            className="flex-grow bg-brand-accent hover:bg-brand-dark text-white font-bold py-3 px-6 rounded-full transition-colors duration-300"
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
