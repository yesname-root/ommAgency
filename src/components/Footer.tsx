import React from 'react';
import { OmmLogo } from './OmmLogo';
import { ArrowUp, Github, Twitter, Linkedin, Instagram, Film, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black pt-12 pb-10 sm:pt-16 sm:pb-12 text-white font-sans relative overflow-hidden">
      {/* Top faint radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-[#e62235]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 pb-10 sm:pb-16">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <OmmLogo size="lg" variant="white" showSubtext={true} />
            <p className="text-xs sm:text-sm text-stone-200 max-w-sm leading-relaxed font-sans">
              OMM is a premier digital agency engineering bespoke web applications from scratch alongside 8K cinema production and editorial photography.
            </p>

            {/* Live Agency Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#121118] border border-[#d9d4c7]/30 text-[11px] sm:text-xs font-mono text-stone-100 font-medium shadow-sm max-w-full">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="truncate">Studio Status: Accepting Select Retainers</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-[#e62235] font-bold">
              Directory
            </div>
            <ul className="space-y-2.5 text-xs font-mono text-stone-200 font-medium">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">01. Overview</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">02. Services</a>
              </li>
              <li>
                <a href="#work" className="hover:text-white transition-colors">03. Selected Work</a>
              </li>
              <li>
                <a href="#trust" className="hover:text-white transition-colors">04. Client Trust</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">05. Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Studio Locations & Social Links */}
          <div className="md:col-span-4 space-y-4">
            <div className="text-xs font-mono uppercase tracking-widest text-[#e62235] font-bold">
              Studio Locations
            </div>
            <div className="text-xs font-mono text-stone-200 space-y-1.5 font-medium">
              <div>• San Francisco — 500 Howard Street</div>
              <div>• Tokyo — Minato City, Aoyama</div>
              <div>• London — Shoreditch High Street</div>
            </div>

            <div className="pt-2 flex items-center gap-3 text-stone-200">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/10 hover:bg-[#e62235] hover:text-white active:scale-95 transition-all border border-white/20" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/10 hover:bg-[#e62235] hover:text-white active:scale-95 transition-all border border-white/20" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://www.linkedin.com/in/soujannyamaiti" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/10 hover:bg-[#e62235] hover:text-white active:scale-95 transition-all border border-white/20" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://www.instagram.com/omm.itis?igsh=cHZua2Zib2tkY3g1" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/10 hover:bg-[#e62235] hover:text-white active:scale-95 transition-all border border-white/20" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] sm:text-xs font-mono text-stone-300">
          <div>
            © {new Date().getFullYear()} OMM Digital Agency Inc. All rights reserved.
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            <button
              onClick={scrollToTop}
              className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#e62235] text-white active:scale-95 transition-all border border-white/20"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
