import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    const toggleMenu = () => setIsOpen(!isOpen);

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Products', path: '/products' },
        { name: 'Brands', path: '/brands' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4'}`}>
            {/* Top Bar (Hidden on mobile) */}
            <div className={`hidden md:flex justify-between items-center px-6 py-1 text-xs text-gray-400 border-b border-white/10 mb-2 transition-opacity ${scrolled ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>
                <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 hover:text-[var(--secondary)] transition cursor-pointer"><Phone size={12} /> +91 98765 43210</span>
                    <span className="flex items-center gap-1 hover:text-[var(--secondary)] transition cursor-pointer"><MapPin size={12} /> Main Road, City Center</span>
                </div>
                <div className="flex gap-4">
                    <span className="tracking-widest uppercase text-[10px] font-semibold">Premium Hardware & Sanitary Solutions</span>
                </div>
            </div>

            <div className="container mx-auto px-4 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="text-2xl font-bold font-[var(--font-heading)] text-white flex items-center gap-2">
                    <div className="w-10 h-10 bg-[var(--secondary)] rounded-tl-xl rounded-br-xl flex items-center justify-center text-white text-xl font-bold shadow-[0_0_15px_rgba(59,130,246,0.5)]">A</div>
                    <span className="tracking-tighter">AKSHAT <span className="text-[var(--secondary)]">ENTERPRISES</span></span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8 bg-white/5 px-6 py-2 rounded-full border border-white/10 backdrop-blur-sm">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`text-sm font-medium transition-colors tracking-wide ${location.pathname === link.path ? 'text-[var(--secondary)]' : 'text-gray-300 hover:text-white'}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu Toggle */}
                <div className="flex items-center gap-4">
                    <button
                        className="md:hidden text-white hover:text-[var(--secondary)] transition"
                        onClick={toggleMenu}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="md:hidden absolute top-[100%] left-0 w-full bg-black/95 backdrop-blur-xl border-t border-white/10 flex flex-col py-6 px-6 h-screen animate-in slide-in-from-top-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className="py-4 text-xl text-gray-300 font-medium border-b border-white/5 last:border-0 hover:text-[var(--secondary)] hover:pl-2 transition-all"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
