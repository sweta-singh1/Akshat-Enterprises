import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { Shield, Users, Clock, Award } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const About = () => {
    return (
        <>
            <Helmet>
                <title>About Us | Akshat Enterprises</title>
                <meta name="description" content="Learn about Akshat Enterprises, your trusted hardware and sanitaryware partner since 2010. Quality, integrity, and customer satisfaction." />
            </Helmet>

            {/* Header */}
            <div className="relative py-20 bg-black text-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--secondary)] to-black opacity-20" />
                <div className="relative z-10">
                    <h1 className="text-4xl font-bold mb-4 text-white">About Akshat Enterprises</h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">Building relationships through quality products and trusted service.</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                {/* Story Section */}
                <div className="flex flex-col md:flex-row gap-12 items-center mb-24">
                    <div className="md:w-1/2">
                        <div className="bg-[var(--bg-card)] h-80 rounded-[var(--radius-md)] flex items-center justify-center text-gray-500 border border-white/5 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--secondary)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            Store Image / Team Photo
                        </div>
                    </div>
                    <div className="md:w-1/2">
                        <h2 className="text-3xl font-bold mb-6 text-white">Our Story</h2>
                        <p className="text-gray-400 mb-4 leading-relaxed">
                            Established in 2010, Akshat Enterprises started with a simple vision: to provide high-quality hardware and sanitary solutions to our local community. Over the years, we have grown from a small shop to a comprehensive showroom dealing in top-tier brands and a vast range of products.
                        </p>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            We believe in honesty, transparent pricing, and guiding our customers to make the best choices for their homes and projects. Whether you are a homeowner renovating your bathroom or a contractor building a complex, we have the supplies and expertise you need.
                        </p>
                    </div>
                </div>

                {/* Values */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-24">
                    {[
                        { icon: <Clock size={32} />, title: "Experience", desc: "Over a decade of industry expertise." },
                        { icon: <Shield size={32} />, title: "Quality", desc: "100% genuine and certified products." },
                        { icon: <Users size={32} />, title: "Service", desc: "Customer-centric approach and support." },
                        { icon: <Award size={32} />, title: "Trust", desc: "Authorized dealers for leading brands." }
                    ].map((val, idx) => (
                        <div key={idx} className="text-center p-8 bg-[var(--bg-card)] border border-white/5 rounded-[var(--radius-md)] hover:border-[var(--secondary)] hover:shadow-lg transition group">
                            <div className="text-[var(--secondary)] mb-4 flex justify-center group-hover:scale-110 transition-transform">{val.icon}</div>
                            <h3 className="font-bold text-lg mb-2 text-white">{val.title}</h3>
                            <p className="text-gray-500 text-sm">{val.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Owner's Message (Optional) */}
                <div className="bg-gradient-to-r from-blue-900 to-[var(--bg-card)] text-white p-12 rounded-[var(--radius-md)] text-center border border-white/10 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent" />
                    <h2 className="text-2xl font-bold mb-6">Owner's Message</h2>
                    <blockquote className="text-xl italic mb-6 max-w-3xl mx-auto text-gray-300">
                        "At Akshat Enterprises, we don't just sell products; we sell peace of mind. Every pipe, every tile, and every faucet is chosen to ensure it lasts a lifetime. We are committed to being your partner in building better spaces."
                    </blockquote>
                    <div className="font-bold text-[var(--accent)]">- Name, Founder</div>
                </div>
            </div>
        </>
    );
};

export default About;
