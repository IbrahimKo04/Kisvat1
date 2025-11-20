
import React from 'react';
import { useLocation, Link, useParams, Navigate } from 'react-router-dom';
import { Order } from '../types';

export const ThankYouPage: React.FC = () => {
    const { state } = useLocation();
    const { orderId } = useParams();
    const order = state?.order as Order;

    if (!order || order.id !== orderId) {
        // Redirect if order data is not present, prevents direct access
        return <Navigate to="/" replace />;
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center animate-fade-in">
            <div className="bg-white p-8 md:p-12 rounded-lg shadow-xl max-w-3xl mx-auto">
                <h1 className="text-4xl font-serif text-brand-dark mb-4">Thank You For Your Order!</h1>
                <p className="text-brand-text/80 mb-6">Your order has been placed successfully.</p>
                <div className="bg-brand-primary/20 p-4 rounded-md mb-8">
                    <p className="font-bold">Order ID: <span className="text-brand-accent">{order.id}</span></p>
                </div>

                <div className="text-left mb-8">
                    <h2 className="text-2xl font-serif text-brand-dark mb-4">Order Summary</h2>
                    {order.items.map(item => (
                        <div key={item.id} className="flex justify-between items-center border-b py-2">
                            <p>{item.name} <span className="text-gray-500">x {item.quantity}</span></p>
                            <p>₹{(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                    ))}
                    <div className="flex justify-between font-bold text-lg pt-4 mt-2">
                        <p>Total Paid</p>
                        <p>₹{order.total.toFixed(2)}</p>
                    </div>
                </div>

                <div className="text-left bg-gray-100 p-4 rounded-md mb-8">
                    <h3 className="font-bold mb-2">Shipping To:</h3>
                    <p>{order.customer.fullName}</p>
                    <p>{order.customer.address}</p>
                    <p>{order.customer.city}, {order.customer.pincode}</p>
                </div>

                <p className="mb-8">An email confirmation has been sent to <strong>{order.customer.email}</strong>. Estimated dispatch is within 3-5 business days.</p>

                <div className="space-x-4">
                    <Link to="/products" className="bg-brand-accent hover:bg-brand-dark text-white font-bold py-3 px-8 rounded-full transition duration-300">
                        Continue Shopping
                    </Link>
                    <button onClick={() => window.print()} className="bg-gray-200 hover:bg-gray-300 text-brand-dark font-bold py-3 px-8 rounded-full transition duration-300">
                        Print Receipt
                    </button>
                </div>
            </div>
        </div>
    );
};
