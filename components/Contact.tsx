
import React from 'react';
import { ContactInfo, SocialMediaLinks } from '../types';
import EmailIcon from './icons/EmailIcon';
import PhoneIcon from './icons/PhoneIcon';
import LocationIcon from './icons/LocationIcon';
import LinkedInIcon from './icons/LinkedInIcon';
import FacebookIcon from './icons/FacebookIcon';
import InstagramIcon from './icons/InstagramIcon';
import TwitterIcon from './icons/TwitterIcon';

interface ContactProps {
  contact: ContactInfo;
  social: SocialMediaLinks;
}

const Contact: React.FC<ContactProps> = ({ contact, social }) => {
  return (
    <section id="contact" className="py-16 sm:py-20 md:py-24">
      <h2 className="text-4xl font-bold text-center mb-12">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-600">Get in Touch</span>
      </h2>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 bg-slate-800/50 p-8 rounded-lg border border-slate-700">
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold text-amber-400">Contact Details</h3>
          <a href={`mailto:${contact.email}`} className="flex items-center space-x-4 text-gray-300 hover:text-amber-400 transition-colors">
            <EmailIcon className="w-6 h-6" />
            <span>{contact.email}</span>
          </a>
          <a href={`tel:${contact.phone}`} className="flex items-center space-x-4 text-gray-300 hover:text-amber-400 transition-colors">
            <PhoneIcon className="w-6 h-6" />
            <span>{contact.phone}</span>
          </a>
          <div className="flex items-start space-x-4 text-gray-300">
            <LocationIcon className="w-6 h-6 mt-1 flex-shrink-0" />
            <span>{contact.address}</span>
          </div>
        </div>
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold text-amber-400">Follow Us</h3>
          <div className="flex space-x-6">
            <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-400 transition-colors">
              <LinkedInIcon className="w-8 h-8" />
            </a>
            <a href={social.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-400 transition-colors">
              <FacebookIcon className="w-8 h-8" />
            </a>
            <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-400 transition-colors">
              <InstagramIcon className="w-8 h-8" />
            </a>
            <a href={social.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-400 transition-colors">
              <TwitterIcon className="w-8 h-8" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
