import React, { useState, useEffect, useCallback } from 'react';
import HomePage from './components/HeroSection';
import TeamSection from './components/TeamSection';
import UniversoPage from './components/PortalSection';
import FooterSection from './components/FooterSection';
import VideogamePage from './components/VideogameSection';
import GraphicNovelPage from './components/GraphicNovelSection';
import WebSeriesPage from './components/WebSeriesSection';

const StarryBackground: React.FC = () => {
    const stars = Array.from({ length: 150 }).map((_, i) => {
        const style = {
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDuration: `${2 + Math.random() * 3}s`,
            animationDelay: `${Math.random() * 5}s`,
        };
        return <div key={i} className="stars" style={style}></div>;
    });

    return (
        <div className="parallax-bg bg-gradient-to-br from-indigo-950 via-[#0c0a1a] to-violet-950">
            {stars}
             <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>
        </div>
    );
};

const navLinks = [
    { href: '/', label: 'Inicio' },
    { href: '/universo', label: 'Universo' },
    { href: '/videojuego', label: 'Videojuego' },
    { href: '/novela-grafica', label: 'Novela Gráfica' },
    { href: '/serie-web', label: 'Serie Web' },
];

const Navbar: React.FC<{ navigate: (path: string) => void; currentPath: string; }> = ({ navigate, currentPath }) => {
    const [isOpen, setIsOpen] = useState(false);
    
    const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
        e.preventDefault();
        navigate(path);
        setIsOpen(false);
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/40 backdrop-blur-md border-b border-violet-500/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <a href="#/" onClick={(e) => handleNav(e, '/')} className="font-cinzel text-xl text-white text-glow">
                            BOGOTÁ SUEÑA
                        </a>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {navLinks.map(link => (
                                <a key={link.href} href={'#' + link.href} onClick={(e) => handleNav(e, link.href)} 
                                   className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${currentPath === link.href ? 'bg-violet-500/30 text-amber-200' : 'text-gray-300 hover:bg-slate-700/50 hover:text-white'}`}>
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>
                    <div className="-mr-2 flex md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} type="button" className="bg-slate-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-white" aria-controls="mobile-menu" aria-expanded="false">
                            <span className="sr-only">Open main menu</span>
                            <svg className={`${isOpen ? 'hidden' : 'block'} h-6 w-6`} xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                            <svg className={`${isOpen ? 'block' : 'hidden'} h-6 w-6`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            <div className={`${isOpen ? 'block' : 'hidden'} md:hidden`} id="mobile-menu">
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    {navLinks.map(link => (
                        <a key={link.href} href={'#' + link.href} onClick={(e) => handleNav(e, link.href)} 
                           className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${currentPath === link.href ? 'bg-violet-500/30 text-amber-200' : 'text-gray-300 hover:bg-slate-700/50 hover:text-white'}`}>
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>
        </nav>
    );
};

const App: React.FC = () => {
    const [route, setRoute] = useState(window.location.hash.slice(1) || '/');

    const navigate = useCallback((path: string) => {
        window.location.hash = path;
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        const handleHashChange = () => {
            setRoute(window.location.hash.slice(1) || '/');
        };
        window.addEventListener('hashchange', handleHashChange);
        return () => {
            window.removeEventListener('hashchange', handleHashChange);
        };
    }, []);
    
    const renderPage = () => {
        switch (route) {
            case '/':
                return <HomePage navigate={navigate} />;
            case '/universo':
                return <UniversoPage navigate={navigate} />;
            case '/videojuego':
                return <VideogamePage />;
            case '/novela-grafica':
                return <GraphicNovelPage />;
            case '/serie-web':
                return <WebSeriesPage />;
            default:
                // Simple 404 page
                return (
                     <div className="h-screen w-full flex flex-col items-center justify-center text-center p-4">
                        <h1 className="font-cinzel text-5xl font-bold text-white text-glow">404 - Sueño no encontrado</h1>
                        <p className="mt-4 text-lg text-gray-300">La página que buscas se ha perdido en la niebla.</p>
                        <a href="#/" onClick={(e) => { e.preventDefault(); navigate('/'); }}
                           className="mt-8 px-6 py-3 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400 text-cyan-200 rounded-full font-semibold tracking-wider uppercase text-sm">
                            Volver al Inicio
                        </a>
                    </div>
                );
        }
    };

    return (
        <div className="relative isolate overflow-x-hidden">
            <StarryBackground />
            <Navbar navigate={navigate} currentPath={route} />
            <main className="relative z-10 pt-16">
                {renderPage()}
            </main>
            { route !== '/' && <FooterSection /> }
        </div>
    );
};

export default App;