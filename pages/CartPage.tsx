
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { TrashIcon } from '../components/icons';
import { Order } from '../types';

export const CartPage: React.FC = () => {
    const { state, dispatch } = useCart();
    const navigate = useNavigate();
    const [checkoutStep, setCheckoutStep] = useState(1);
    const [customerInfo, setCustomerInfo] = useState({
        fullName: '', email: '', phone: '', address: '', city: '', pincode: ''
    });

    const subtotal = state.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shipping = 50; // Placeholder
    const taxes = subtotal * 0.05; // 5% placeholder tax
    const total = subtotal + shipping + taxes;

    const handleQuantityChange = (id: string, quantity: number) => {
        dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity: Math.max(0, quantity) } });
    };

    const handleRemoveItem = (id: string) => {
        dispatch({ type: 'REMOVE_ITEM', payload: { id } });
    };
    
    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCustomerInfo({ ...customerInfo, [e.target.name]: e.target.value });
    };

    const handleCheckoutSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate payment success
        const orderId = `KC-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
        
        const newOrder: Order = {
            id: orderId,
            items: state.items,
            total,
            customer: customerInfo,
            createdAt: new Date().toISOString(),
        };

        dispatch({ type: 'CLEAR_CART' });
        navigate(`/thankyou/${orderId}`, { state: { order: newOrder } });
    };

    if (state.items.length === 0) {
        return (
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                <h1 className="text-3xl font-serif text-brand-dark mb-4">Your Basket is Empty</h1>
                <p className="text-brand-text/80 mb-8">Discover beautiful ridas and gifts to fill it up.</p>
                <Link to="/products" className="bg-brand-accent hover:bg-brand-dark text-white font-bold py-3 px-8 rounded-full transition duration-300">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-serif text-center mb-10 text-brand-dark">
                {checkoutStep === 1 ? 'Your Shopping Basket' : 'Checkout'}
            </h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2">
                    {checkoutStep === 1 ? (
                        <div className="bg-white p-6 rounded-lg shadow-lg space-y-4">
                            {state.items.map(item => (
                                <div key={item.id} className="flex items-center justify-between border-b pb-4 last:border-b-0">
                                    <div className="flex items-center gap-4">
                                        <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-md" />
                                        <div>
                                            <h3 className="font-bold text-lg">{item.name}</h3>
                                            <p className="text-sm text-gray-600">₹{item.price.toFixed(2)}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <input type="number" value={item.quantity} onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value, 10))} className="w-16 p-1 border rounded-md text-center" min="1" />
                                        <p className="font-bold w-24 text-right">₹{(item.price * item.quantity).toFixed(2)}</p>
                                        <button onClick={() => handleRemoveItem(item.id)} className="text-red-500 hover:text-red-700">
                                            <TrashIcon className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <form onSubmit={handleCheckoutSubmit} className="bg-white p-8 rounded-lg shadow-lg space-y-6">
                            <h2 className="text-2xl font-serif mb-4">Shipping Information</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="text" name="fullName" placeholder="Full Name" required onChange={handleFormChange} className="p-2 border rounded-md" />
                                <input type="email" name="email" placeholder="Email" required onChange={handleFormChange} className="p-2 border rounded-md" />
                            </div>
                            <input type="tel" name="phone" placeholder="Phone (Optional)" onChange={handleFormChange} className="w-full p-2 border rounded-md" />
                            <input type="text" name="address" placeholder="Shipping Address" required onChange={handleFormChange} className="w-full p-2 border rounded-md" />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="text" name="city" placeholder="City" required onChange={handleFormChange} className="p-2 border rounded-md" />
                                <input type="text" name="pincode" placeholder="Pincode" required onChange={handleFormChange} className="p-2 border rounded-md" />
                            </div>
                            <h2 className="text-2xl font-serif pt-6 mb-4">Payment</h2>
                            <p className="text-sm text-gray-600">This is a mock checkout. No real payment will be processed.</p>
                             <button type="submit" className="w-full bg-brand-accent hover:bg-brand-dark text-white font-bold py-3 px-6 rounded-full transition duration-300 mt-4">
                                Pay Securely (Sandbox Mode)
                            </button>
                        </form>
                    )}
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-lg h-fit">
                    <h2 className="text-2xl font-serif mb-6 border-b pb-4">Order Summary</h2>
                    <div className="space-y-3">
                        <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
                        <div className="flex justify-between"><span>Shipping</span><span>₹{shipping.toFixed(2)}</span></div>
                        <div className="flex justify-between"><span>Taxes</span><span>₹{taxes.toFixed(2)}</span></div>
                        <div className="flex justify-between font-bold text-xl pt-4 border-t mt-4"><span>Total</span><span>₹{total.toFixed(2)}</span></div>
                    </div>
                    {checkoutStep === 1 && (
                        <button onClick={() => setCheckoutStep(2)} className="w-full bg-brand-accent hover:bg-brand-dark text-white font-bold py-3 px-6 rounded-full transition duration-300 mt-6">
                            Proceed to Checkout
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};
