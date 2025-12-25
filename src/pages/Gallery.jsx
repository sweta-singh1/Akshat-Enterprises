import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { X } from 'lucide-react';

const IMAGES = [
    { id: 1, src: 'https://via.placeholder.com/600x400?text=Showroom+Interior', category: 'Showroom' },
    { id: 2, src: 'https://via.placeholder.com/600x400?text=Sanitary+Display', category: 'Sanitaryware' },
    { id: 3, src: 'https://via.placeholder.com/600x400?text=Tile+Selection', category: 'Tiles' },
    { id: 4, src: 'https://via.placeholder.com/600x400?text=Pipe+Fittings', category: 'Hardware' },
    { id: 5, src: 'https://via.placeholder.com/600x400?text=Bathroom+Project', category: 'Projects' },
    { id: 6, src: 'https://via.placeholder.com/600x400?text=Kitchen+Tiles', category: 'Tiles' },
];

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <>
            <Helmet>
                <title>Gallery | Akshat Enterprises</title>
                <meta name="description" content="View photos of our showroom, products, and completed projects." />
            </Helmet>

            <div className="relative py-20 bg-black text-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--secondary)] to-black opacity-20" />
                <div className="relative z-10">
                    <h1 className="text-4xl font-bold mb-4 text-white">Gallery</h1>
                    <p className="text-gray-400">A glimpse into our world of quality and style.</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {IMAGES.map((img) => (
                        <div
                            key={img.id}
                            className="relative group cursor-pointer overflow-hidden rounded-[var(--radius-md)] h-72 bg-[var(--bg-card)] border border-white/5"
                            onClick={() => setSelectedImage(img)}
                        >
                            <img
                                src={img.src}
                                alt={img.category}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="text-white font-bold border border-white px-6 py-2 rounded-full uppercase text-sm tracking-wide hover:bg-white hover:text-black transition">View</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 animate-in fade-in duration-200 backdrop-blur-sm">
                    <button
                        className="absolute top-6 right-6 text-white hover:text-[var(--secondary)] transition"
                        onClick={() => setSelectedImage(null)}
                    >
                        <X size={40} />
                    </button>
                    <img
                        src={selectedImage.src}
                        alt={selectedImage.category}
                        className="max-w-full max-h-[90vh] rounded-[var(--radius-sm)] shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10"
                    />
                </div>
            )}
        </>
    );
};

export default Gallery;
