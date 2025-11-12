
import React from 'react';

const MoonForgeLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" {...props}>
    <defs>
      <radialGradient id="copperGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
        <stop offset="0%" style={{ stopColor: '#fcd34d', stopOpacity: 1 }} />
        <stop offset="75%" style={{ stopColor: '#fb923c', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#c2410c', stopOpacity: 1 }} />
      </radialGradient>
    </defs>
    <g fill="url(#copperGradient)">
      {/* Crescent Moon */}
      <path d="M50 0 A50 50 0 1 0 50 100 A40 40 0 1 1 50 0 Z" />
      {/* Letter 'M' inside the moon */}
      <path d="M35 65 L42 40 L50 55 L58 40 L65 65 L58 65 L50 50 L42 65 Z" />
      {/* Spark/Ignition */}
      <path d="M60 20 L75 35 L65 45 L90 50 L65 55 L75 65 L60 80 L65 60 L50 55 L65 40 Z" />
    </g>
  </svg>
);

export default MoonForgeLogo;
