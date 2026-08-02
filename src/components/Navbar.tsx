import React, { useState, useEffect } from 'react';
import { OmmLogo } from './OmmLogo';
import { Menu, X, ArrowUpRight, Sparkles, PhoneCall, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  onOpenContact?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') return saved;
      if (window.matchMedia('(prefers-color-scheme: light)').matches) {
        return 'light';
      }
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light-theme');
      root.classList.remove('dark-theme');
    } else {
      root.classList.add('dark-theme');
      root.classList.remove('light-theme');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Check active section
      const sections = ['hero', 'services', 'work', 'trust', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Work', href: '#work', id: 'work' },
    { name: 'Trust', href: '#trust', id: 'trust' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-3 sm:top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <div
        className={`pointer-events-auto w-full max-w-5xl rounded-full transition-all duration-300 px-3.5 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between border backdrop-blur-xl shrink-0 ${
          scrolled
            ? 'bg-black/85 border-white/20 shadow-[0_12px_40px_rgba(0,0,0,0.85)]'
            : 'bg-black/65 border-white/12 shadow-[0_6px_24px_rgba(0,0,0,0.6)]'
        }`}
      >
        {/* Left: OMM Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          className="flex items-center gap-2 group shrink-0"
          aria-label="OMM Home"
        >
          <OmmLogo size="sm" variant="white" showSubtext={false} />
          <span className="hidden xl:inline-block w-1.5 h-1.5 rounded-full bg-[#e62235] animate-pulse ml-0.5" />
        </a>

        {/* Center: Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-1.5 bg-white/5 p-1 rounded-full border border-white/5 whitespace-nowrap">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 relative whitespace-nowrap ${
                  isActive
                    ? 'text-white bg-white/10 font-semibold'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#e62235] glow-cherry" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Primary Call to Action Button */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Light/Dark Mode Toggle Switch */}
          <button
            onClick={toggleTheme}
            type="button"
            role="switch"
            aria-checked={theme === 'dark'}
            aria-label="Toggle light and dark theme"
            className={`group relative inline-flex items-center h-8 sm:h-9 rounded-full p-1 transition-all duration-300 border cursor-pointer select-none shrink-0 ${
              theme === 'dark'
                ? 'bg-black/60 border-white/20 text-white hover:border-white/40 shadow-[0_0_15px_rgba(255,255,255,0.05)]'
                : 'bg-stone-200/90 border-stone-300 text-stone-900 hover:border-stone-400 shadow-inner'
            }`}
          >
            {/* Sliding Pill Background Indicator */}
            <div
              className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full transition-all duration-300 shadow-sm ${
                theme === 'dark'
                  ? 'left-1 bg-white/20 border border-white/20'
                  : 'left-[calc(50%+2px)] bg-white border border-stone-200/80'
              }`}
            />

            {/* Dark Mode Side (Left) */}
            <div
              className={`relative z-10 flex items-center gap-1.5 px-2.5 sm:px-3 text-xs font-heading font-semibold transition-colors duration-300 ${
                theme === 'dark' ? 'text-white' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              <Moon className={`w-3.5 h-3.5 transition-transform duration-300 ${theme === 'dark' ? 'text-amber-300 scale-110' : 'text-stone-400'}`} />
              <span className="hidden sm:inline">Dark</span>
            </div>

            {/* Light Mode Side (Right) */}
            <div
              className={`relative z-10 flex items-center gap-1.5 px-2.5 sm:px-3 text-xs font-heading font-semibold transition-colors duration-300 ${
                theme === 'light' ? 'text-stone-900' : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Sun className={`w-3.5 h-3.5 transition-transform duration-300 ${theme === 'light' ? 'text-amber-500 scale-110' : 'text-stone-400'}`} />
              <span className="hidden sm:inline">Light</span>
            </div>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 active:scale-95 transition-all border border-white/10 shrink-0"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Backdrop & Navigation overlay */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden pointer-events-auto"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="pointer-events-auto fixed top-16 sm:top-20 inset-x-4 max-w-lg mx-auto bg-black/95 backdrop-blur-2xl border border-white/15 rounded-3xl p-5 sm:p-6 shadow-2xl z-50 flex flex-col gap-4 max-h-[calc(100vh-5.5rem)] overflow-y-auto overscroll-contain animate-in fade-in slide-in-from-top-4 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <OmmLogo size="sm" variant="white" showSubtext={true} />
              <span className="text-xs font-mono text-[#e62235] px-2.5 py-0.5 rounded-full bg-[#e62235]/10 border border-[#e62235]/30">
                Agency Navigation
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`flex items-center justify-between p-3.5 rounded-xl text-sm font-heading font-medium transition-colors ${
                    activeSection === link.id
                      ? 'bg-[#e62235]/15 text-white border border-[#e62235]/30'
                      : 'text-white/80 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-4 h-4 text-white/40" />
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleNavClick('#contact');
                }}
                className="w-full py-3.5 rounded-xl bg-[#e62235] text-white font-heading font-semibold text-center text-sm shadow-[0_0_20px_rgba(230,34,53,0.5)] active:scale-[0.99] transition-transform flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Contact Our Studio</span>
              </button>
            </div>
          </div>
        </>
      )}
    </header>
  );
};
