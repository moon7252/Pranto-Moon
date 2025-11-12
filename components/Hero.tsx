
import React from 'react';
import MoonForgeLogo from './icons/MoonForgeLogo';

interface HeroProps {
  name: string;
  tagline: string;
  description: string;
}

const Hero: React.FC<HeroProps> = ({ name, tagline, description }) => {
  return (
    <section className="text-center py-16 sm:py-20 md:py-24">
      <div className="flex justify-center items-center mb-6">
        <MoonForgeLogo className="w-24 h-24 sm:w-32 sm:h-32" />
      </div>
      <h1 className="text-5xl md:text-7xl font-bold">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-600">{name}</span>
      </h1>
      <p className="mt-4 text-xl md:text-2xl text-gray-300">{tagline}</p>
      <p className="mt-6 max-w-2xl mx-auto text-gray-400 leading-relaxed">
        {description}
      </p>
    </section>
  );
};

export default Hero;
