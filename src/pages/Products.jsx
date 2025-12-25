import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { Helmet } from 'react-helmet-async';
import { Search } from 'lucide-react';

// Help locally or import
const SectionHeader = ({ title, subtitle }) => (
    <div className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-2 text-white">{title}</h1>
        <p className="text-gray-400">{subtitle}</p>
    </div>
);

// Dummy Data
const PRODUCTS_DATA = [
    { id: 1, name: 'PVC Pipes - Heavy Duty', category: 'Hardware', brand: 'Astral', description: 'High-quality PVC pipes for plumbing and drainage.', image: '' },
    { id: 2, name: 'Ceramic Floor Tiles - Marble Finish', category: 'Tiles', brand: 'Kajaria', description: 'Premium 60x60 vitrified tiles with glossy marble finish.', image: '' },
    { id: 3, name: 'Wash Basin - Wall Hung', category: 'Sanitaryware', brand: 'Hindware', description: 'Elegant wall-hung wash basin for modern bathrooms.', image: '' },
    { id: 4, name: 'Chrome Bath Faucet', category: 'Sanitaryware', brand: 'Jaquar', description: 'Single lever basin mixer with chrome finish.', image: '' },
    { id: 5, name: 'Steel Door Handle', category: 'Hardware', brand: 'Godrej', description: 'Stainless steel mortise door handle set.', image: '' },
    { id: 6, name: 'Wall Tiles - Kitchen Splash', category: 'Tiles', brand: 'Somany', description: 'Decorative wall tiles for kitchen backsplashes.', image: '' },
    { id: 7, name: 'Water Tank 1000L', category: 'Hardware', brand: 'Sintex', description: 'Triple layer UV protected water storage tank.', image: '' },
    { id: 8, name: 'Western Toilet Seat', category: 'Sanitaryware', brand: 'Parryware', description: 'Soft-close western commode with dual flush.', image: '' },
    { id: 9, name: 'Wooden Finish Floor Tiles', category: 'Tiles', brand: 'Rak', description: 'Matte finish wooden texture tiles for bedrooms.', image: '' },
];

const CATEGORIES = ['All', 'Hardware', 'Sanitaryware', 'Tiles'];

const Products = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [filter, setFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    // Sync category from URL
    useEffect(() => {
        const categoryParam = searchParams.get('category');
        if (categoryParam) {
            // Capitalize first letter logic or map
            const found = CATEGORIES.find(c => c.toLowerCase() === categoryParam.toLowerCase());
            if (found) setFilter(found);
        }
    }, [searchParams]);

    const handleFilterChange = (cat) => {
        setFilter(cat);
        if (cat === 'All') {
            searchParams.delete('category');
            setSearchParams(searchParams);
        } else {
            setSearchParams({ category: cat.toLowerCase() });
        }
    };

    const filteredProducts = PRODUCTS_DATA.filter(product => {
        const matchesCategory = filter === 'All' || product.category === filter;
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.brand.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <>
            <Helmet>
                <title>Products | Akshat Enterprises</title>
                <meta name="description" content="Browse our wide range of hardware, sanitaryware, pipes, and tiles. Top brands like Jaquar, Kajaria, Astral, and more." />
            </Helmet>

            <div className="relative py-20 bg-black overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--secondary)] to-black opacity-10" />
                <div className="container mx-auto px-4 relative z-10">
                    <SectionHeader title="Our Products" subtitle="Explore our complete collection of building materials." />

                    {/* Controls */}
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 bg-[var(--bg-card)] p-6 rounded-[var(--radius-md)] border border-white/5">

                        {/* Filter Tabs */}
                        <div className="flex flex-wrap gap-2">
                            {CATEGORIES.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => handleFilterChange(cat)}
                                    className={`px-5 py-2 rounded-full font-bold text-sm transition-all ${filter === cat
                                            ? 'bg-[var(--secondary)] text-white shadow-[0_0_10px_rgba(59,130,246,0.5)]'
                                            : 'bg-black/40 text-gray-400 hover:text-white hover:bg-black/60'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* Search */}
                        <div className="relative w-full md:w-80">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                            <input
                                type="text"
                                placeholder="Search products..."
                                className="w-full pl-10 pr-4 py-2.5 bg-black/50 border border-white/10 rounded-full focus:outline-none focus:ring-1 focus:ring-[var(--secondary)] text-white placeholder-gray-600 transition"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                    </div>

                    {/* Grid */}
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-24 bg-[var(--bg-card)] rounded-xl border border-white/5 border-dashed">
                            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
                            <button onClick={() => { setFilter('All'); setSearchTerm('') }} className="mt-4 text-[var(--secondary)] font-bold hover:underline">Clear Filters</button>
                        </div>
                    )}

                </div>
            </div>
        </>
    );
};

export default Products;
