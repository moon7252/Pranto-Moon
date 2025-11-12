
import React from 'react';

interface FooterProps {
    name: string;
}

const Footer: React.FC<FooterProps> = ({ name }) => {
  return (
    <footer className="border-t border-slate-800 py-6 text-center text-gray-500">
      <div className="container mx-auto px-6">
        <p>&copy; {new Date().getFullYear()} {name}. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
