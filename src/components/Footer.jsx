import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black text-white pt-20 pb-8 border-t border-white/10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand Info */}
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-10 h-10 bg-[var(--secondary)] rounded-tl-xl rounded-br-xl flex items-center justify-center text-white text-xl font-bold">A</div>
                            <h3 className="text-2xl font-bold tracking-tight">AKSHAT ENT.</h3>
                        </div>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            Your one-stop solution for premium hardware, sanitaryware, and tiles. Quality you can trust, durability you can rely on.
                        </p>
                        <div className="flex gap-4">
                            {/* Social Icons Placeholder */}
                            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[var(--secondary)] hover:text-white text-gray-400 transition-all"><Facebook size={18} /></a>
                            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[var(--secondary)] hover:text-white text-gray-400 transition-all"><Instagram size={18} /></a>
                            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[var(--secondary)] hover:text-white text-gray-400 transition-all"><Twitter size={18} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-8 text-white">Quick Links</h4>
                        <ul className="space-y-4">
                            <li><Link to="/about" className="text-gray-400 hover:text-[var(--secondary)] hover:pl-2 transition-all block">About Us</Link></li>
                            <li><Link to="/products" className="text-gray-400 hover:text-[var(--secondary)] hover:pl-2 transition-all block">Products</Link></li>
                            <li><Link to="/gallery" className="text-gray-400 hover:text-[var(--secondary)] hover:pl-2 transition-all block">Gallery</Link></li>
                            <li><Link to="/brands" className="text-gray-400 hover:text-[var(--secondary)] hover:pl-2 transition-all block">Brands</Link></li>
                            <li><Link to="/contact" className="text-gray-400 hover:text-[var(--secondary)] hover:pl-2 transition-all block">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h4 className="text-lg font-bold mb-8 text-white">Products</h4>
                        <ul className="space-y-4">
                            <li><Link to="/products?category=hardware" className="text-gray-400 hover:text-[var(--secondary)] transition-colors block">Hardware & Fittings</Link></li>
                            <li><Link to="/products?category=sanitaryware" className="text-gray-400 hover:text-[var(--secondary)] transition-colors block">Sanitaryware</Link></li>
                            <li><Link to="/products?category=tiles" className="text-gray-400 hover:text-[var(--secondary)] transition-colors block">Tiles & Flooring</Link></li>
                            <li><Link to="/products?category=paints" className="text-gray-400 hover:text-[var(--secondary)] transition-colors block">Paints & Finishes</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold mb-8 text-white">Get in Touch</h4>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-4group">
                                <MapPin className="text-[var(--secondary)] flex-shrink-0 mt-1" size={20} />
                                <span className="text-gray-400 group-hover:text-white transition">Shop No. 123, Hardware Market, Main Road, City Name - 123456</span>
                            </li>
                            <li className="flex items-center gap-4 group">
                                <Phone className="text-[var(--secondary)] flex-shrink-0" size={20} />
                                <span className="text-gray-400 group-hover:text-white transition">+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-4 group">
                                <Mail className="text-[var(--secondary)] flex-shrink-0" size={20} />
                                <span className="text-gray-400 group-hover:text-white transition">info@akshatenterprises.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 text-center text-gray-600 text-sm">
                    <p>&copy; {new Date().getFullYear()} Akshat Enterprises. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
