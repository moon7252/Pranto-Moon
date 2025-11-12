
import React from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { companyData } from './data';

const App: React.FC = () => {
  return (
    <div className="bg-slate-900 min-h-screen text-gray-200">
      <main className="container mx-auto px-6 py-8 md:py-12">
        <Hero 
          name={companyData.company.name} 
          tagline={companyData.company.tagline} 
          description={companyData.company.description} 
        />
        <Services services={companyData.company.services} />
        <Contact contact={companyData.company.contact} social={companyData.company.social_media} />
      </main>
      <Footer name={companyData.company.name} />
    </div>
  );
};

export default App;
