/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesBento } from './components/ServicesBento';
import { CaseStudies } from './components/CaseStudies';
import { Testimonials } from './components/Testimonials';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingNodeData } from './types';

export default function App() {
  const [selectedNode, setSelectedNode] = useState<FloatingNodeData | null>(null);

  const handleOpenContact = () => {
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050507] text-white font-sans antialiased selection:bg-[#e62235] selection:text-white overflow-x-hidden">
      {/* Floating Sticky Navbar */}
      <Navbar onOpenContact={handleOpenContact} />

      {/* Hero Section with Floating Wires & Value Proposition */}
      <Hero
        onSelectNode={(node) => setSelectedNode(node)}
        onOpenContact={handleOpenContact}
      />

      {/* Services Bento Grid */}
      <ServicesBento onOpenContact={handleOpenContact} />

      {/* Experience & Case Studies Section */}
      <CaseStudies onOpenContact={handleOpenContact} />

      {/* Testimonials & Trust Section */}
      <Testimonials />

      {/* Contact Us Form */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </div>
  );
}
