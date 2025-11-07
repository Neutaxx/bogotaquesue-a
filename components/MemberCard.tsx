
import React from 'react';

interface MemberCardProps {
    name: string;
    role: string;
    imageUrl: string;
    animationDelay: string;
}

const MemberCard: React.FC<MemberCardProps> = ({ name, role, imageUrl, animationDelay }) => {
    return (
        <div 
            className="group relative flex flex-col items-center text-center bg-slate-900/40 p-6 rounded-2xl border border-violet-500/20 backdrop-blur-md transition-all duration-500 ease-in-out hover:border-violet-400/60 hover:scale-105 hover:shadow-2xl hover:shadow-violet-500/20 animate-fadeIn"
            style={{ animationDelay }}
        >
            <div className="relative w-32 h-32 md:w-40 md:h-40 mb-4">
                <img 
                    src={imageUrl} 
                    alt={name}
                    className="w-full h-full rounded-full object-cover border-2 border-violet-500/30 group-hover:border-violet-400 transition-colors duration-500"
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500/20 to-transparent"></div>
                <div className="absolute inset-0 rounded-full ring-2 ring-violet-500/50 group-hover:ring-violet-400 animate-ping group-hover:animate-none transition-all duration-500 opacity-30 group-hover:opacity-60"></div>
            </div>
            <h3 className="font-bold text-xl text-amber-200">{name}</h3>
            <p className="text-violet-200 text-sm mt-1">{role}</p>
        </div>
    );
};

export default MemberCard;
