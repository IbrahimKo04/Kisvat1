import React from 'react';

// Define the paths for the specific images
const mainAboutImage = '/images/kiswat-store.png';
const galleryImages = [
    '/images/rida13.png', 
    '/images/rida14.png', 
    '/images/rida15.png', 
    '/images/rida16.png', 
];

export const AboutPage: React.FC = () => {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
            <h1 className="text-4xl font-serif text-center mb-10 text-brand-dark">About Kiswat Creations</h1>

            <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
                <div className="md:w-1/2">
                    {/* Main "Our Story" image changed to kiswat-store.png */}
                    <img src={mainAboutImage} alt="Kiswat Creations workshop" className="rounded-lg shadow-xl" />
                </div>
                <div className="md:w-1/2">
                    <h2 className="text-3xl font-serif text-brand-dark mb-4">Our Story</h2>
                    <p className="text-brand-text/90 leading-relaxed mb-4">
                        Kiswat Creations was born from a passion for preserving traditional artistry while embracing modern elegance. Our founder, inspired by generations of skilled artisans, envisioned a brand that would bring exquisite, handcrafted garments and goods to a discerning audience.
                    </p>
                    <p className="text-brand-text/90 leading-relaxed">
                        Each piece in our collection is a testament to this vision, crafted with meticulous attention to detail, quality materials, and a deep respect for the craft. We believe in creating items that are not just beautiful, but also meaningful and timeless.
                    </p>
                </div>
            </div>

            <div className="bg-brand-primary/30 p-8 md:p-12 rounded-lg mb-16">
                <h2 className="text-3xl font-serif text-center text-brand-dark mb-8">Our Values</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div>
                        <h3 className="text-xl font-bold font-serif mb-2">Authenticity</h3>
                        <p>Honoring traditional techniques and genuine craftsmanship in every stitch.</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold font-serif mb-2">Quality</h3>
                        <p>Sourcing the finest materials to create products that last a lifetime.</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold font-serif mb-2">Community</h3>
                        <p>Supporting our artisans and building lasting relationships with our customers.</p>
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-3xl font-serif text-center text-brand-dark mb-8">Glimpses of Our Craft</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {/* Gallery images changed to specific ridaX.png files */}
                    <img src={galleryImages[0]} alt="Detail of embroidery" className="rounded-lg shadow-md" />
                    <img src={galleryImages[1]} alt="Artisan at work" className="rounded-lg shadow-md" />
                    <img src={galleryImages[2]} alt="Fabric selection" className="rounded-lg shadow-md" />
                    <img src={galleryImages[3]} alt="Finished product" className="rounded-lg shadow-md" />
                </div>
            </div>
        </div>
    );
};