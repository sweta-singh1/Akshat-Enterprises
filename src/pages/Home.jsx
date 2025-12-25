import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Box, Droplets, Grid, ArrowRight, ShieldCheck, Truck, Star, Search, MapPin, Phone, Mail } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import SectionTitle from '../components/SectionTitle';

// Mock Featured Products
const FEATURED_PRODUCTS = [
    { id: 101, name: 'Premium Rainfall Shower', category: 'Sanitaryware', price: '₹12,499', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600' },
    { id: 102, name: 'Italian Marble Finish Tile', category: 'Tiles', price: '₹120/sqft', image: 'https://images.unsplash.com/photo-1616486029423-aaa478965c96?auto=format&fit=crop&q=80&w=600' },
    { id: 103, name: 'Brass Mortise Handle', category: 'Hardware', price: '₹2,850', image: 'https://images.unsplash.com/photo-1581141849291-1125c7b692b5?auto=format&fit=crop&q=80&w=600' },
];

// Comprehensive Product List
const PRODUCT_CATEGORIES = [
    { name: 'Wall & Floor Tiles', items: ['Vitrified Tiles', 'Ceramic Tiles', 'Kitchen Wall Tiles', 'Bathroom Tiles', 'Parking Tiles', 'Wooden Planks'] },
    { name: 'Sanitaryware', items: ['Water Closets (WC)', 'Wash Basins', 'Urinals', 'Cisterns', 'Seat Covers', 'Flush Tanks'] },
    { name: 'Bath Fittings', items: ['Faucets & Taps', 'Showers', 'Mixers', 'Health Faucets', 'Bathroom Accessories', 'Towel Rails'] },
    { name: 'Plumbing & Hardware', items: ['PVC/CPVC Pipes', 'Water Tanks', 'Motor Pumps', 'Door Handles', 'Locks & Hinges', 'Curtain Rods'] },
    { name: 'Paints & Finishes', items: ['Interior Emulsions', 'Exterior Paints', 'Primers', 'Enamels', 'Wall Putty', 'Texture Paints'] },
    { name: 'Kitchen Essentials', items: ['Kitchen Sinks', 'Chimneys', 'Faucets', 'Cabinet Hardware', 'Trolley Channels', 'Corner Racks'] }
];

const Home = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchTerm)}`);
        }
    };

    return (
        <>
            <Helmet>
                <title>Akshat Enterprises | Premium Hardware, Sanitaryware & Tiles</title>
                <meta name="description" content="Upgrade your space with premium hardware, sanitaryware, and tiles. Authorized dealer for top brands like Astral, Jaquar, Kajaria." />
            </Helmet>

            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img src="/hero-banner.png" alt="Background" className="w-full h-full object-cover scale-105 animate-pulse-slow opacity-60" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/70 to-black/40" />
                </div>

                <div className="relative z-10 container mx-auto px-4 text-center mt-20">
                    <div className="inline-block px-4 py-1 mb-6 border border-[var(--secondary)] rounded-full bg-blue-900/20 backdrop-blur-sm text-[var(--secondary)] text-sm font-bold tracking-widest uppercase animate-in fade-in-0 duration-1000 slide-in-from-bottom-4">
                        Authorized Dealers
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight tracking-tight text-white animate-in fade-in-0 duration-1000 delay-150 slide-in-from-bottom-8">
                        Build with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-[var(--secondary)]">Excellence.</span><br />
                        Design with <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-yellow-200">Style.</span>
                    </h1>

                    {/* Search Bar */}
                    <form onSubmit={handleSearch} className="max-w-xl mx-auto mb-10 relative animate-in fade-in-0 duration-1000 delay-300 slide-in-from-bottom-8">
                        <input
                            type="text"
                            placeholder="Search for tiles, faucets, paints..."
                            className="w-full py-4 pl-6 pr-14 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--secondary)] input-shadow transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button type="submit" className="absolute right-2 top-2 p-2 bg-[var(--secondary)] rounded-full text-white hover:bg-blue-600 transition">
                            <Search size={20} />
                        </button>
                    </form>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center animate-in fade-in-0 duration-1000 delay-500 slide-in-from-bottom-8">
                        <Link to="/products" className="group relative px-8 py-4 bg-[var(--secondary)] rounded-full text-white font-bold text-lg overflow-hidden shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all hover:scale-105">
                            <span className="relative z-10 flex items-center gap-2">Explore Collection <ArrowRight className="group-hover:translate-x-1 transition-transform" /></span>
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </Link>
                        <Link to="/contact" className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white font-bold text-lg hover:bg-white/20 transition-all hover:scale-105">
                            Visit Showroom
                        </Link>
                    </div>
                </div>
            </section>

            {/* Comprehensive Product List */}
            <section className="py-24 bg-[var(--bg-secondary)]">
                <div className="container mx-auto px-4">
                    <SectionTitle title="Everything You Need" subtitle="From foundation to finishing touches, we have it all." />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {PRODUCT_CATEGORIES.map((category, idx) => (
                            <div key={idx} className="bg-[var(--bg-card)] p-6 rounded-2xl border border-white/5 hover:border-[var(--secondary)] transition-all hover:shadow-lg group">
                                <h3 className="text-xl font-bold text-white mb-4 border-b border-white/10 pb-2 group-hover:text-[var(--secondary)] transition-colors">
                                    {category.name}
                                </h3>
                                <ul className="space-y-2">
                                    {category.items.map((item, i) => (
                                        <li key={i} className="text-gray-400 flex items-center gap-2 hover:text-white transition cursor-default">
                                            <div className="w-1.5 h-1.5 rounded-full bg-[var(--secondary)]" /> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-12">
                        <Link to="/products" className="text-[var(--secondary)] font-bold hover:text-white transition flex items-center justify-center gap-1 group">
                            View Full Catalog <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Products Preview */}
            <section className="py-24 bg-[var(--bg-main)]">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-end mb-12">
                        <div className="text-left">
                            <h2 className="text-3xl font-bold text-white mb-2">Featured Collection</h2>
                            <p className="text-gray-400">Handpicked premium items for your home.</p>
                        </div>
                        <Link to="/products" className="hidden md:flex items-center gap-2 text-[var(--secondary)] hover:text-white transition group">
                            View All <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {FEATURED_PRODUCTS.map((prod) => (
                            <Link key={prod.id} to={`/contact?product=${encodeURIComponent(prod.name)}`} className="group relative bg-[var(--bg-card)] rounded-2xl overflow-hidden border border-white/5 hover:border-[var(--secondary)] transition-all duration-300 hover:shadow-2xl">
                                <div className="h-64 overflow-hidden relative">
                                    <img src={prod.image} alt={prod.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full uppercase tracking-wider font-bold">
                                        {prod.category}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[var(--secondary)] transition-colors">{prod.name}</h3>
                                    <div className="flex justify-between items-center mt-4">
                                        <span className="text-[var(--accent)] font-bold text-lg">{prod.price}</span>
                                        <span className="flex items-center gap-1 text-sm text-gray-400 group-hover:text-white transition"><Star size={14} className="fill-[var(--accent)] text-[var(--accent)]" /> Top Rated</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Akshat Enterprises (Founder's Message) */}
            <section className="py-24 bg-[var(--bg-card)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[var(--secondary)]/10 to-transparent pointer-events-none" />
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center gap-16">
                        <div className="md:w-1/3">
                            <div className="relative">
                                <div className="absolute inset-0 bg-[var(--secondary)] rounded-[var(--radius-md)] rotate-6 opacity-20"></div>
                                <img
                                    src="https://via.placeholder.com/400x500?text=Amit+Singh"
                                    alt="Amit Singh - Founder"
                                    className="relative rounded-[var(--radius-md)] shadow-2xl border border-white/10 w-full object-cover"
                                />
                            </div>
                        </div>
                        <div className="md:w-2/3">
                            <div className="inline-block px-3 py-1 bg-[var(--secondary)]/20 text-[var(--secondary)] rounded-full text-sm font-bold mb-4">
                                Founder's Message
                            </div>
                            <h2 className="text-4xl font-bold text-white mb-6">Why <span className="text-[var(--secondary)]">Akshat Enterprises?</span></h2>
                            <blockquote className="text-xl text-gray-300 italic leading-relaxed mb-8 border-l-4 border-[var(--secondary)] pl-6">
                                "Our mission has always been simple: to provide products that we would use in our own homes. Quality, transparency, and durability are not just words for us; they are the pillars of Akshat Enterprises. When you build with us, you build for generations."
                            </blockquote>
                            <div>
                                <h3 className="text-2xl font-bold text-white">Amit Singh</h3>
                                <p className="text-[var(--accent)] font-medium">Founder & Owner</p>
                            </div>

                            <div className="grid grid-cols-2 gap-6 mt-10">
                                <div className="flex items-center gap-3">
                                    <ShieldCheck className="text-green-500" size={24} />
                                    <span className="text-gray-300">100% Genuine Products</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Truck className="text-[var(--accent)]" size={24} />
                                    <span className="text-gray-300">Reliable Delivery</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact & Map Section */}
            <section className="relative py-24 bg-black">
                <div className="container mx-auto px-4">
                    <SectionTitle title="Visit Our Showroom" subtitle="Experience our collection in person." />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-[var(--bg-card)] rounded-2xl overflow-hidden border border-white/10">
                        {/* Map Embed */}
                        <div className="h-[400px] w-full bg-gray-800 relative group">
                            {/* Placeholder for iframe */}
                            <div className="absolute inset-0 flex items-center justify-center text-gray-500 bg-gray-900 group-hover:bg-gray-800 transition">
                                <div className="text-center">
                                    <MapPin size={48} className="mx-auto mb-2 text-[var(--secondary)]" />
                                    <p>Google Map Preview</p>
                                    <p className="text-sm mt-2 text-gray-500">Shop No. 123, Hardware Market, City Center</p>
                                </div>
                            </div>
                            {/* Replace src below with actual Google Maps Embed link */}
                            <iframe
                                title="Google Map"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.9!2d77.12!3d28.61!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzM2LjAiTiA3N8KwMDcnMTIuMCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0, opacity: 0.6, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                                allowFullScreen=""
                                loading="lazy"
                                className="group-hover:opacity-80 transition-opacity"
                            ></iframe>
                        </div>

                        {/* Quick Contact Form */}
                        <div className="p-8 md:p-12">
                            <h3 className="text-2xl font-bold text-white mb-2">Get in Touch</h3>
                            <p className="text-gray-400 mb-8">Have a question? Send us a quick message.</p>

                            <form className="space-y-4">
                                <input type="text" placeholder="Your Name" className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-[var(--radius-sm)] text-white focus:outline-none focus:border-[var(--secondary)] focus:ring-1 focus:ring-[var(--secondary)] transition" />
                                <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-[var(--radius-sm)] text-white focus:outline-none focus:border-[var(--secondary)] focus:ring-1 focus:ring-[var(--secondary)] transition" />
                                <textarea rows="3" placeholder="Message or Product Inquiry" className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-[var(--radius-sm)] text-white focus:outline-none focus:border-[var(--secondary)] focus:ring-1 focus:ring-[var(--secondary)] transition"></textarea>
                                <button type="submit" className="w-full bg-[var(--secondary)] text-white font-bold py-3 rounded-[var(--radius-sm)] hover:bg-blue-600 transition shadow-lg">
                                    Send Message
                                </button>
                            </form>

                            <div className="mt-8 pt-8 border-t border-white/5 flex gap-6 text-sm text-gray-400">
                                <span className="flex items-center gap-2"><Phone size={16} className="text-[var(--secondary)]" /> +91 98765 43210</span>
                                <span className="flex items-center gap-2"><Mail size={16} className="text-[var(--secondary)]" /> info@akshatent.com</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
