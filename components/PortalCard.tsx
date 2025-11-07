import React from 'react';

interface PortalCardProps {
    title: string;
    targetId: string;
    icon: React.ReactNode;
    synopsis: string;
    imageUrl: string;
    reverse: boolean;
    animationDelay: string;
}

const PortalCard: React.FC<PortalCardProps> = ({ title, targetId, icon, synopsis, imageUrl, reverse, animationDelay }) => {
    
    const handleScrollClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        const element = document.getElementById(targetId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div 
            className={`flex flex-col lg:flex-row ${reverse ? 'lg:flex-row-reverse' : ''} items-center gap-8 lg:gap-12 animate-fadeIn`}
            style={{ animationDelay }}
        >
            <div className="w-full lg:w-1/2 relative group animate-float">
                <div className="absolute -inset-2 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <button 
                    onClick={handleScrollClick}
                    className="relative w-full aspect-video bg-slate-800 rounded-lg overflow-hidden shadow-2xl shadow-black/50 block text-left"
                    aria-label={`Explorar el mundo de ${title}`}
                >
                    <img src={imageUrl} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:bg-black/40 transition-colors duration-300"></div>
                </button>
            </div>
            <div className="w-full lg:w-1/2">
                <div className="flex items-center gap-4">
                    {icon}
                    <h3 className="font-cinzel text-3xl md:text-4xl text-glow">{title}</h3>
                </div>
                <p className="mt-4 text-lg text-gray-300 leading-relaxed">{synopsis}</p>
                 <div className="mt-6">
                    <button 
                        onClick={handleScrollClick}
                        className="inline-block px-6 py-3 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400 text-cyan-200 rounded-full font-semibold tracking-wider uppercase text-sm transition-all duration-300 ease-in-out backdrop-blur-sm hover:shadow-cyan-400/30"
                    >
                       Ver Detalles
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PortalCard;