import React from 'react';
import { PlayIcon } from './icons';
import trailerGif from '../images/Portada1serieweb.gif'; // asegúrate de que la ruta sea correcta

const WebSeriesPage: React.FC = () => {
    return (
        <div className="min-h-[85vh] flex flex-col items-center justify-center px-6 md:px-12 py-20 md:py-24 animate-fadeIn">
            <div className="relative max-w-6xl mx-auto w-full text-center">
                <h1 className="font-cinzel text-3xl md:text-5xl font-bold text-glow mb-8">
                    Fragmentos de otra
                </h1>
                <p className="text-lg max-w-4xl mx-auto text-gray-300 leading-relaxed mb-20">
                    Sara Rincón vive sola en Chapinero hasta que una madrugada, a las 2:13 a.m., descubre que los espejos de su casa muestran una Bogotá deformada que solo existe hasta las 4:46 a.m. 
                    Al principio cree que son alucinaciones, pero pronto entiende que despierta como una luciente tardía. 
                    Su reflejo empieza a actuar por cuenta propia, mostrando secretos que nadie más podría conocer. 
                    Cuando esa otra versión intenta ocupar su lugar, Sara comprende que la ciudad soñadora no es un refugio, 
                    sino una presencia consciente que busca reemplazarla.
                </p>

                <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center w-full">
                    {/* GIF del Tráiler (vertical y sin recorte) */}
                    <div className="w-full lg:w-3/5 flex justify-center">
                        <div className="w-[240px] md:w-[280px] lg:w-[320px] aspect-[9/16] bg-slate-800/50 rounded-lg border-2 border-violet-400/40 shadow-xl overflow-hidden flex items-center justify-center">
                            <img
                                src={trailerGif}
                                alt="Tráiler - Fragmentos de otra"
                                className="w-full h-full object-contain"
                            />
                        </div>
                    </div>

                    {/* Info List */}
                    <div className="w-full lg:w-2/5 text-left">
                        <ul className="space-y-8">
                            <li>
                                <strong className="font-semibold text-amber-200 block text-xl">Formato:</strong>
                                <span className="text-violet-200 text-lg">
                                    Webserie de episodios cortos (3-5 minutos).
                                </span>
                            </li>
                            <li>
                                <strong className="font-semibold text-amber-200 block text-xl">Temas Clave:</strong>
                                <span className="text-violet-200 text-lg">
                                    Sueños, memoria, reflejo, realismo mágico urbano.
                                </span>
                            </li>
                            <li>
                                <strong className="font-semibold text-amber-200 block text-xl">Público Objetivo:</strong>
                                <span className="text-violet-200 text-lg">
                                    Jóvenes y adultos interesados en ficción urbana y narrativa onírica.
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WebSeriesPage;

