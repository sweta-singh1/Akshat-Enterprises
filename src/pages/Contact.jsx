import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const Contact = () => {
    return (
        <>
            <Helmet>
                <title>Contact Us | Akshat Enterprises</title>
                <meta name="description" content="Get in touch with Akshat Enterprises. Visit our showroom, call us, or request a quote online." />
            </Helmet>

            {/* Header */}
            <div className="relative py-20 bg-black text-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--secondary)] to-black opacity-20" />
                <div className="relative z-10">
                    <h1 className="text-4xl font-bold mb-4 text-white">Contact Us</h1>
                    <p className="text-gray-400">We'd love to hear from you. Visit us or send a message.</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                    {/* Contact Info & Map */}
                    <div>
                        <h2 className="text-2xl font-bold mb-8 text-white">Get in Touch</h2>

                        <div className="space-y-8 mb-10">
                            <div className="flex items-start gap-5">
                                <div className="bg-[var(--bg-card)] p-4 rounded-xl text-[var(--secondary)] border border-white/5"><MapPin size={24} /></div>
                                <div>
                                    <h3 className="font-bold mb-1 text-white text-lg">Our Showroom</h3>
                                    <p className="text-gray-400">Shop No. 123, Hardware Market,<br />Main Road, City Name - 123456</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-5">
                                <div className="bg-[var(--bg-card)] p-4 rounded-xl text-[var(--secondary)] border border-white/5"><Phone size={24} /></div>
                                <div>
                                    <h3 className="font-bold mb-1 text-white text-lg">Call Us</h3>
                                    <p className="text-gray-400 hover:text-[var(--secondary)] transition cursor-pointer">+91 98765 43210</p>
                                    <p className="text-gray-400 hover:text-[var(--secondary)] transition cursor-pointer">+91 01234 56789</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-5">
                                <div className="bg-[var(--bg-card)] p-4 rounded-xl text-[var(--secondary)] border border-white/5"><Mail size={24} /></div>
                                <div>
                                    <h3 className="font-bold mb-1 text-white text-lg">Email Us</h3>
                                    <p className="text-gray-400 hover:text-[var(--secondary)] transition cursor-pointer">info@akshatenterprises.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-5">
                                <div className="bg-[var(--bg-card)] p-4 rounded-xl text-[var(--secondary)] border border-white/5"><Clock size={24} /></div>
                                <div>
                                    <h3 className="font-bold mb-1 text-white text-lg">Business Hours</h3>
                                    <p className="text-gray-400">Mon - Sat: 9:00 AM - 8:00 PM</p>
                                    <p className="text-gray-400">Sunday: Closed</p>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="w-full h-80 bg-[var(--bg-card)] rounded-xl flex items-center justify-center text-gray-500 border border-white/10 hover:border-white/20 transition overflow-hidden">
                            <div className="text-center">
                                <MapPin size={48} className="mx-auto mb-2 opacity-50" />
                                <span>Google Map Embed</span>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-[var(--bg-card)] p-8 rounded-2xl shadow-2xl border border-white/5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--secondary)] blur-[100px] opacity-20" />

                        <h2 className="text-3xl font-bold mb-2 text-white relative z-10">Send a Message</h2>
                        <p className="text-gray-400 mb-8 relative z-10">Fill out the form below and we will get back to you shortly.</p>

                        <form className="space-y-5 relative z-10">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Your Name</label>
                                <input type="text" className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-[var(--radius-sm)] focus:ring-2 focus:ring-[var(--secondary)] focus:border-transparent outline-none text-white transition placeholder-gray-600" placeholder="John Doe" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                                <input type="tel" className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-[var(--radius-sm)] focus:ring-2 focus:ring-[var(--secondary)] focus:border-transparent outline-none text-white transition placeholder-gray-600" placeholder="+91 98765 43210" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Select Interest</label>
                                <select className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-[var(--radius-sm)] focus:ring-2 focus:ring-[var(--secondary)] focus:border-transparent outline-none text-white transition">
                                    <option className="bg-gray-800">General Inquiry</option>
                                    <option className="bg-gray-800">Product Quote</option>
                                    <option className="bg-gray-800">Bulk Order</option>
                                    <option className="bg-gray-800">Complaint/Service</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                                <textarea rows="4" className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-[var(--radius-sm)] focus:ring-2 focus:ring-[var(--secondary)] focus:border-transparent outline-none text-white transition placeholder-gray-600" placeholder="How can we help you?"></textarea>
                            </div>

                            <button type="submit" className="w-full bg-[var(--secondary)] text-white font-bold py-4 rounded-[var(--radius-sm)] hover:bg-blue-600 transition shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_rgba(59,130,246,0.5)]">
                                Send Message
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </>
    );
};

export default Contact;
