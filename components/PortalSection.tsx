import React from 'react';
import TeamSection from './TeamSection';
import { DreamPortalIcon, BookOpenIcon, FragmentedScreenIcon } from './icons';

interface UniversoPageProps {
    navigate: (path: string) => void;
}

const PortalLink: React.FC<{
    href: string;
    icon: React.ReactNode;
    title: string;
    description: string;
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}> = ({ href, icon, title, description, onClick }) => (
    <a href={href} onClick={onClick} className="group relative block p-8 bg-gradient-to-br from-slate-900/50 to-violet-900/20 rounded-2xl border border-violet-500/20 backdrop-blur-md transition-all duration-300 hover:border-violet-400/60 hover:scale-105 hover:shadow-2xl hover:shadow-violet-500/20 text-center">
        <div className="flex justify-center mb-4">{icon}</div>
        <h3 className="font-cinzel text-2xl text-amber-200 group-hover:text-glow-secondary">{title}</h3>
        <p className="mt-2 text-violet-200">{description}</p>
        <div className="absolute -inset-2 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-lg blur opacity-0 group-hover:opacity-30 transition duration-500"></div>
    </a>
);

const UniversoPage: React.FC<UniversoPageProps> = ({ navigate }) => {
    
    const handleNavigate = (path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        navigate(path);
    };

    return (
        <div className="px-6 md:px-12 py-20 md:py-24 space-y-24 md:space-y-32">
            <section className="text-center animate-fadeIn">
                <h1 className="font-cinzel text-3xl md:text-5xl font-bold text-glow-secondary">
                    Explora el universo de La Bogotá que Sueña
                </h1>
                <p className="mt-4 text-lg max-w-3xl mx-auto text-gray-300">
                    Sumérgete en un universo narrativo que se expande a través de diferentes medios. Descubre las historias que habitan en el reflejo onírico de nuestra ciudad.
                </p>
            </section>

            <TeamSection />

            <section className="animate-fadeIn" style={{ animationDelay: '0.4s' }}>
                <h2 className="font-cinzel text-3xl md:text-5xl text-center font-bold text-glow-secondary mb-16">
                    Elige el mundo que quieres soñar primero
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    <PortalLink
                        href="#/videojuego"
                        onClick={handleNavigate('/videojuego')}
                        icon={<DreamPortalIcon className="w-12 h-12 text-cyan-300 transition-transform group-hover:scale-110" />}
                        title="Videojuego"
                        description="Navega entre la vigilia y el sueño para salvar la memoria."
                    />
                    <PortalLink
                        href="#/novela-grafica"
                        onClick={handleNavigate('/novela-grafica')}
                        icon={<BookOpenIcon className="w-12 h-12 text-cyan-300 transition-transform group-hover:scale-110" />}
                        title="Novela Gráfica"
                        description="Descubre una ciudad donde la tinta y los recuerdos respiran."
                    />
                    <PortalLink
                        href="#/serie-web"
                        onClick={handleNavigate('/serie-web')}
                        icon={<FragmentedScreenIcon className="w-12 h-12 text-cyan-300 transition-transform group-hover:scale-110" />}
                        title="Serie Web"
                        description="Asómate a las vidas transformadas por los sueños compartidos."
                    />
                </div>
            </section>
        </div>
    );
};

export default UniversoPage;