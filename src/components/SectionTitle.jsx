import React from 'react';

const SectionTitle = ({ title, subtitle, className = "" }) => (
    <div className={`text-center mb-12 ${className}`}>
        <h2 className="text-3xl font-bold mb-3 text-white">{title}</h2>
        {subtitle && <p className="text-gray-400 max-w-2xl mx-auto">{subtitle}</p>}
    </div>
);

export default SectionTitle;
