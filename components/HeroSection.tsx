import React from 'react';

interface HomePageProps {
    navigate: (path: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
    
    const handleNavigate = (event: React.MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        navigate('/universo');
    };

    return (
        <section className="h-screen w-full flex flex-col items-center justify-center text-center p-4 relative dream-container -mt-16">
            <div className="relative z-10 animate-fadeIn">
                <h1 className="font-cinzel text-4xl md:text-7xl lg:text-8xl font-bold text-white text-glow">
                    LA BOGOTÁ QUE SUEÑA
                </h1>
                <p className="mt-4 md:mt-6 text-lg md:text-xl max-w-3xl mx-auto text-gray-300 tracking-wider">
                    Un universo narrativo transmedia donde la ciudad sueña y la memoria resiste.
                </p>
                <a
                    href="#/universo"
                    onClick={handleNavigate}
                    className="mt-10 inline-block px-8 py-4 bg-violet-500/20 hover:bg-violet-500/40 border border-violet-400 text-violet-200 rounded-full font-semibold tracking-widest uppercase transition-all duration-300 ease-in-out backdrop-blur-sm animate-slow-pulse hover:shadow-violet-400/50"
                >
                    Explorar el universo
                </a>
            </div>
        </section>
    );
};

export default HomePage;