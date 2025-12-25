import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const ProductCard = ({ product }) => {
    return (
        <div className="bg-[var(--bg-card)] rounded-[var(--radius-md)] overflow-hidden shadow-lg border border-white/5 hover:border-[var(--secondary)] transition-all duration-300 flex flex-col h-full group">
            <div className="h-48 bg-gray-800 overflow-hidden relative">
                <img
                    src={product.image || 'https://via.placeholder.com/400x300?text=Product'}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-sm px-2 py-1 text-xs font-bold rounded text-white uppercase border border-white/10">
                    {product.category}
                </div>
            </div>

            <div className="p-5 flex flex-col flex-grow">
                <h3 className="font-bold text-lg mb-1 text-white group-hover:text-[var(--secondary)] transition-colors">{product.name}</h3>
                <p className="text-sm text-[var(--text-muted)] mb-3">{product.brand}</p>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-grow leading-relaxed">{product.description}</p>

                <Link
                    to={`/contact?product=${encodeURIComponent(product.name)}`}
                    className="w-full mt-auto border border-white/20 text-white py-3 rounded-[var(--radius-sm)] font-bold text-center hover:bg-[var(--secondary)] hover:border-[var(--secondary)] transition flex items-center justify-center gap-2 group/btn"
                >
                    Get Quote <ArrowUpRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </Link>
            </div>
        </div>
    );
};

export default ProductCard;
