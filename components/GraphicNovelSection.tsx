import React, { useState } from 'react';
import portadaNovela from '../images/portadanovela.gif';
import page1 from '../images/pagina1.jpeg';
import page2 from '../images/pagina2.jpeg';
import page3 from '../images/pagina3.jpeg';
import page4 from '../images/pagina4.jpeg';

const GraphicNovelPage: React.FC = () => {
    const [selectedPage, setSelectedPage] = useState<number | null>(null);

    const pages = [
        { id: 1, label: 'Página 1', src: page1 },
        { id: 2, label: 'Página 2', src: page2 },
        { id: 3, label: 'Página 3', src: page3 },
        { id: 4, label: 'Página 4', src: page4 },
    ];

    const currentPage = pages.find((p) => p.id === selectedPage) || null;

    const handleOpen = (id: number) => setSelectedPage(id);
    const handleClose = () => setSelectedPage(null);

    return (
        <div className="min-h-[85vh] flex flex-col items-center justify-center px-6 md:px-12 py-20 md:py-24 animate-fadeIn">
            <div className="relative max-w-5xl mx-auto w-full text-center">
                <h1 className="font-cinzel text-3xl md:text-5xl font-bold text-glow mb-8">
                    Donde la tinta respira
                </h1>
                <p className="text-lg max-w-4xl mx-auto text-gray-300 leading-relaxed mb-16">
                    Valentina Ríos encuentra el diario de Mateo Álvarez, un estudiante desaparecido años atrás. 
                    El cuaderno revela cómo Mateo descubre que es luciente, alguien capaz de entrar en la Bogotá soñada, 
                    una versión onírica y distorsionada de la ciudad. Lo que para Mateo comienza como una curiosidad artística 
                    se va oscureciendo con símbolos extraños y páginas cada vez más caóticas. A medida que Valentina avanza en la lectura, 
                    lo real y lo onírico comienzan a confundirse, hasta que entiende que el diario no solo cuenta una historia: 
                    también la arrastra dentro de ella.
                </p>

                <div className="w-full">
                    {/* Portada principal horizontal */}
                    <div className="aspect-video w-full max-w-4xl mx-auto bg-slate-800/50 rounded-lg overflow-hidden border-2 border-violet-400/40 mb-8 shadow-xl">
                        <img
                            src={portadaNovela}
                            alt="Portada de la novela gráfica Donde la tinta respira"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Recuadros de páginas verticales */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                        {pages.map((page) => (
                            <button
                                key={page.id}
                                onClick={() => handleOpen(page.id)}
                                className="group aspect-[9/16] bg-slate-800/50 rounded overflow-hidden border border-cyan-400/30 hover:border-amber-300 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                            >
                                <img
                                    src={page.src}
                                    alt={page.label}
                                    className="w-full h-full object-cover group-hover:opacity-90 transition-opacity duration-300"
                                />
                            </button>
                        ))}
                    </div>

                    <p className="text-center text-gray-500 text-sm mt-4 italic">
                        Haz clic en una página para verla en grande.
                    </p>
                </div>
            </div>

            {/* Modal para ver la página en grande */}
            {currentPage && (
                <div
                    className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4"
                    onClick={handleClose}
                >
                    <div
                        className="bg-slate-900 rounded-xl border border-violet-400/60 shadow-2xl max-w-3xl w-full p-4 md:p-6 flex flex-col items-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="w-full flex justify-end mb-4">
                            <button
                                onClick={handleClose}
                                className="text-gray-300 hover:text-white text-sm uppercase tracking-wider"
                            >
                                Cerrar ✕
                            </button>
                        </div>

                        <div className="w-full flex justify-center">
                            <div className="w-[260px] md:w-[320px] lg:w-[380px] aspect-[9/16] bg-slate-800 rounded-lg border border-violet-400/60 overflow-hidden flex items-center justify-center">
                                <img
                                    src={currentPage.src}
                                    alt={currentPage.label}
                                    className="w-full h-full object-contain"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GraphicNovelPage;

