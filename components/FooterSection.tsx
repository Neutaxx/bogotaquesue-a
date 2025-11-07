
import React from 'react';

const FooterSection: React.FC = () => {
    return (
        <footer className="h-[50vh] flex items-center justify-center text-center p-4 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-[#0c0a1a] to-transparent"></div>
            <p className="relative z-10 font-cinzel text-xl md:text-3xl text-gray-400 text-glow-secondary animate-fadeIn" style={{ animationDelay: '1s' }}>
                “Bogotá sueña a través de quienes aún recuerdan.”
            </p>
        </footer>
    );
};

export default FooterSection;
