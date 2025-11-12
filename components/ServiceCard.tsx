
import React from 'react';
import { ServiceItem } from '../types';

interface ServiceCardProps {
  service: ServiceItem;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <div className="bg-slate-800/50 rounded-lg p-6 flex flex-col border border-slate-700 hover:border-amber-500 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/10">
      <h3 className="text-2xl font-semibold mb-3 text-amber-400">{service.category}</h3>
      <p className="text-gray-400 mb-4 flex-grow">{service.description}</p>
      <ul className="space-y-2">
        {service.items.map((item, index) => (
          <li key={index} className="flex items-start">
            <svg className="w-5 h-5 mr-2 text-amber-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span className="text-gray-300">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ServiceCard;
