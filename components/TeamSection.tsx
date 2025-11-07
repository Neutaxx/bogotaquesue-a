
import React from 'react';
import MemberCard from './MemberCard';
import juanImg from '../images/juan.jpeg';
import camiloImg from '../images/CamiloCasasbuenas.jpeg';
import danielImg from '../images/Daniel.jpeg';
import abelImg from '../images/Abel.jpeg';

const teamMembers = [
    {
        name: 'Juan David Neuta León',
        role: 'Director narrativo, desarrollador y programador interactivo',
        imageUrl: juanImg,
    },
    {
        name: 'Abel Baena',
        role: 'Ilustrador y director visual',
        imageUrl: abelImg,
    },
    {
        name: 'Camilo Casasbuenas',
        role: 'Productor y coordinador general',
        imageUrl: camiloImg,
    },
    {
        name: 'Daniel Cortés',
        role: 'Guionista y artista conceptual',
        imageUrl: danielImg,
    }
];

const TeamSection: React.FC = () => {
    return (
        <section className="animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            <h2 className="font-cinzel text-3xl md:text-5xl text-center font-bold text-glow-secondary mb-16">
                Los Lucientes detrás del proyecto
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
                {teamMembers.map((member, index) => (
                    <MemberCard 
                        key={member.name} 
                        name={member.name}
                        role={member.role}
                        imageUrl={member.imageUrl}
                        animationDelay={`${index * 0.2 + 0.4}s`}
                    />
                ))}
            </div>
        </section>
    );
};

export default TeamSection;
