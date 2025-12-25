import React from 'react';
import { Helmet } from 'react-helmet-async';

// Mock brands
const BRANDS = [
    'Astral', 'Ashirvad', 'Finolex', 'Supreme', // Pipes
    'Jaquar', 'Hindware', 'Cera', 'Parryware', // Sanitary
    'Kajaria', 'Somany', 'Johnson', 'Rak', // Tiles
    'Asian Paints', 'Berger', 'Dr.Fixit', 'Fevicol' // Others
];

const Brands = () => {
    return (
        <>
            <Helmet>
                <title>Brands We Deal In | Akshat Enterprises</title>
                <meta name="description" content="We are authorized dealers for top hardware and sanitary brands like Jaquar, Astral, Kajaria, and more." />
            </Helmet>

            <div className="relative py-20 bg-black text-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--secondary)] to-black opacity-20" />
                <div className="relative z-10">
                    <h1 className="text-4xl font-bold mb-4 text-white">Trusted Brands</h1>
                    <p className="text-gray-400">We partner with the best to bring you the best.</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {BRANDS.map((brand, idx) => (
                        <div key={idx} className="bg-[var(--bg-card)] p-8 rounded-[var(--radius-md)] border border-white/5 flex items-center justify-center hover:border-[var(--secondary)] hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] transition group cursor-pointer">
                            {/* Logo Placeholder */}
                            <div className="text-lg font-bold text-gray-500 group-hover:text-white transition">{brand}</div>
                        </div>
                    ))}
                </div>

                <div className="mt-24 text-center">
                    <h2 className="text-2xl font-bold mb-10 text-white">Why Choose Branded Products?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-5xl mx-auto">
                        <div className="bg-[var(--bg-card)] p-6 rounded-xl border border-white/5">
                            <h3 className="font-bold mb-2 text-[var(--secondary)]">Durability</h3>
                            <p className="text-gray-400 text-sm">Branded products come with quality assurance and last much longer than unbranded alternatives.</p>
                        </div>
                        <div className="bg-[var(--bg-card)] p-6 rounded-xl border border-white/5">
                            <h3 className="font-bold mb-2 text-[var(--secondary)]">Warranty</h3>
                            <p className="text-gray-400 text-sm">Enjoy official manufacturer warranties and reliable service support for years to come.</p>
                        </div>
                        <div className="bg-[var(--bg-card)] p-6 rounded-xl border border-white/5">
                            <h3 className="font-bold mb-2 text-[var(--secondary)]">Performance</h3>
                            <p className="text-gray-400 text-sm">Superior performance, better finish, and advanced technology compared to local alternatives.</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Brands;
