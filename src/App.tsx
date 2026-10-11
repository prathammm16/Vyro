import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandStatement } from './components/BrandStatement';
import { Industries } from './components/Industries';
import { Services } from './components/Services';
import { SelectedWork } from './components/SelectedWork';
import { Process } from './components/Process';
import { WhyVyro } from './components/WhyVyro';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedServiceForInquiry, setSelectedServiceForInquiry] = useState<string | undefined>(
    undefined
  );
  const [selectedIndustryForInquiry, setSelectedIndustryForInquiry] = useState<string>(
    'FOOD & HOSPITALITY'
  );

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectIndustry = (industryTitle: string) => {
    setSelectedIndustryForInquiry(industryTitle);
    scrollToContact();
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedServiceForInquiry(serviceTitle);
    scrollToContact();
  };

  const handleInquireProject = (projectName: string) => {
    setSelectedServiceForInquiry(`Concept Inspiration: ${projectName}`);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#0B0D0F] text-[#F4F0E8] font-sans selection:bg-[#B9ED45] selection:text-[#0B0D0F]">
      {/* 1. Navigation */}
      <Navbar onTalkClick={scrollToContact} />

      <main>
        {/* 2. Hero Section */}
        <Hero onCtaClick={scrollToContact} />

        {/* 3. Brand Statement */}
        <BrandStatement />

        {/* 4. Industries We Serve (01 / WHO WE WORK WITH) */}
        <Industries onSelectIndustry={handleSelectIndustry} />

        {/* 5. Services (02 / WHAT WE DO) */}
        <Services onSelectService={handleSelectService} />

        {/* 6. Selected Work (03 / SELECTED WORK) */}
        <SelectedWork onInquireProject={handleInquireProject} />

        {/* 7. Process (04 / HOW WE WORK) */}
        <Process />

        {/* 8. Why VYRO */}
        <WhyVyro />

        {/* 9. Contact & Lead Generation */}
        <Contact
          key={`${selectedIndustryForInquiry}-${selectedServiceForInquiry || 'default'}`}
          initialIndustry={selectedIndustryForInquiry}
          initialService={selectedServiceForInquiry}
        />
      </main>

      {/* 10. Footer */}
      <Footer />
    </div>
  );
}
