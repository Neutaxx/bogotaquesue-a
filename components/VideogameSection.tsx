import React, { useState } from 'react';
import farolaImg from '../images/Farola.jpeg';
import charcoImg from '../images/charcoreflejo.jpeg';
import relojImg from '../images/reloj.jpeg';

const keyObjects = [
    {
        name: "Farola Intermitente",
        description: "Representa la delgada línea entre lo visible y lo oculto. Su luz parpadeante revela breves destellos del mundo soñador superpuestos sobre la realidad.",
        imageUrl: farolaImg,
    },
    {
        name: "Charco Reflejo",
        description: "Refleja lo que hay al otro lado, mostrando imágenes de la ciudad soñadora incluso antes de que Andrés cruce. En él aparece fugazmente Laura, distorsionada por las ondas del agua.",
        imageUrl: charcoImg,
    },
    {
        name: "Reloj de Péndulo",
        description: "Una reliquia cubierta de musgo, su tic-tac es irregular, como simarcara el tiempo de los sueños. Cuando Andrés lo toca, el entorno se ralentiza y el cielo parece detenerse por unos segundos.",
        imageUrl: relojImg,
    },
];

type KeyObject = typeof keyObjects[0];

const KeyObjectCard: React.FC<{ name: string; imageUrl: string; onClick: () => void; }> = ({ name, imageUrl, onClick }) => (
    <button 
        onClick={onClick}
        className="group relative overflow-hidden rounded-lg border border-violet-500/20 transition-all duration-300 hover:shadow-2xl hover:shadow-violet-500/20 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-violet-400"
    >
        <img src={imageUrl} alt={name} className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <h4 className="absolute bottom-0 left-0 p-4 font-bold text-amber-200 text-xl text-left">{name}</h4>
    </button>
);

const ObjectModal: React.FC<{ object: KeyObject; onClose: () => void; }> = ({ object, onClose }) => (
    <div 
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md animate-fadeIn"
        onClick={onClose}
    >
        <div 
            className="relative bg-slate-900/90 border border-violet-500/50 rounded-2xl max-w-lg w-11/12 mx-auto flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
        >
            <img src={object.imageUrl} alt={object.name} className="w-full h-64 object-cover"/>
            <div className="p-6 md:p-8 text-left">
                <h3 className="font-cinzel text-3xl text-glow-secondary mb-4">{object.name}</h3>
                <p className="text-gray-300 leading-relaxed">{object.description}</p>
                 <button 
                    onClick={onClose}
                    className="mt-6 px-5 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400 text-cyan-200 rounded-full font-semibold tracking-wider uppercase text-sm transition-colors duration-300"
                >
                    Cerrar
                </button>
            </div>
        </div>
    </div>
);


const VideogamePage: React.FC = () => {
    const [selectedObject, setSelectedObject] = useState<KeyObject | null>(null);

    return (
        <>
            <div className="min-h-[85vh] flex flex-col items-center justify-center px-6 md:px-12 py-20 md:py-24 animate-fadeIn">
                <div className="relative max-w-7xl mx-auto w-full text-center">
                     <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-cyan-400/10 rounded-full blur-3xl animate-pulse -z-10"></div>
                     <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-violet-500/10 rounded-full blur-3xl animate-pulse -z-10" style={{animationDelay: '2s'}}></div>

                    <h1 className="font-cinzel text-4xl md:text-6xl font-bold text-glow mb-8">
                        El Paso de la Luz
                    </h1>
                    <p className="text-lg max-w-4xl mx-auto text-gray-300 leading-relaxed mb-24">
                        Laura descubre que es luciente, capaz de cruzar hacia la ciudad soñadora, un mundo onírico que existe cada vez que la capital duerme. Allí, su hermano gemelo Andrés deberá enfrentarse a la ciudad misma, que lo confunde con visiones y lo obliga a elegir entre su hermana y su propia identidad. Marcado por su ausencia, Andrés crece decidido a traerla de vuelta. Sin poseer el don, desafía los límites entre lo real y lo soñado hasta convertirse en el primer no luciente capaz de entrar en esa dimensión. Al final comprende que rescatarla implica aceptar la pérdida y despertar.
                    </p>

                    <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-glow-secondary mb-12">
                        Objetos Clave
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {keyObjects.map(obj => <KeyObjectCard key={obj.name} name={obj.name} imageUrl={obj.imageUrl} onClick={() => setSelectedObject(obj)} />)}
                    </div>
                </div>
            </div>
            {selectedObject && <ObjectModal object={selectedObject} onClose={() => setSelectedObject(null)} />}
        </>
    );
};

export default VideogamePage;