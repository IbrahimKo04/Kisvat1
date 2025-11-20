import React, { useState } from 'react';

// The Map URL found for your address, linking directly to the location.
const MAP_URL = "https://maps.google.com/?cid=12340111136102935772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQ";

export const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock form submission
        setStatus('Sending...');
        setTimeout(() => {
            setStatus('Thank you for your message! We will get back to you soon.');
            setFormData({ name: '', email: '', subject: '', message: '' });
        }, 1500);
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
            <h1 className="text-4xl font-serif text-center mb-10 text-brand-dark">Get In Touch</h1>
            <p className="text-center text-lg text-brand-text/80 max-w-2xl mx-auto mb-12">
                We'd love to hear from you! Whether you have a question about our products, an order, or just want to say hello, please feel free to reach out.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Contact Form */}
                <div className="bg-white p-8 rounded-lg shadow-lg">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-bold text-gray-700">Full Name</label>
                            <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent" />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-bold text-gray-700">Email Address</label>
                            <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent" />
                        </div>
                        <div>
                            <label htmlFor="subject" className="block text-sm font-bold text-gray-700">Subject</label>
                            <input type="text" name="subject" id="subject" required value={formData.subject} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent" />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-bold text-gray-700">Message</label>
                            <textarea name="message" id="message" rows={4} required value={formData.message} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent"></textarea>
                        </div>
                        <div>
                            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-sm font-bold text-white bg-brand-accent hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent transition-colors">
                                Send Message
                            </button>
                        </div>
                        {status && <p className="text-center text-green-600">{status}</p>}
                    </form>
                </div>

                {/* Contact Info */}
                <div className="space-y-8">
                    <div>
                        <h3 className="text-2xl font-serif text-brand-dark mb-4">Contact Information</h3>
                        <p><strong>Email:</strong> contact@kiswatcreations.com</p>
                        <p><strong>Phone:</strong> +91 76005 80052</p>
                        <p><strong>Address:</strong> 3373, 4, Bazar Khadi Rd, Zampa Bazaar, Begampura, Surat, Gujarat 395003</p>
                    </div>
                    <div>
                        <h3 className="text-2xl font-serif text-brand-dark mb-4">Our Location</h3>
                        {/* Map Embed Section: Placeholder for the map or link */}
                        <div className="w-full h-64 bg-brand-primary/10 border-2 border-brand-primary/40 rounded-lg shadow-md flex items-center justify-center text-center p-4">
                            <p className="text-brand-text/80">
                                To view our exact location:
                                <br />
                                <a 
                                    href={MAP_URL}
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="text-brand-accent hover:underline font-bold mt-2 inline-block"
                                >
                                    Open Kisvat Creation on Google Maps
                                </a>
                            </p>
                        </div>
                        <p className="mt-2 text-sm text-brand-text/70 italic">
                            *Clicking the link will open Google Maps in a new tab.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};