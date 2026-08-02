import React from 'react';
import { FloatingNodes } from './FloatingNodes';
import { CLIENT_LOGOS, HERO_NODES } from '../data/agencyData';
import { FloatingNodeData } from '../types';
import { ArrowUpRight, Sparkles, Film, Code2, ChevronDown, CheckCircle2, Camera, Code, Server, Activity } from 'lucide-react';

interface HeroProps {
  onSelectNode?: (node: FloatingNodeData) => void;
  onOpenContact?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectNode, onOpenContact }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen pt-28 sm:pt-48 pb-16 sm:pb-28 flex flex-col justify-between overflow-hidden bg-[#050507]">
      {/* Soft blurred radial gradient overlays in diffused cherry red over deep black background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-radial-cherry-top pointer-events-none opacity-40 blur-3xl" />
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-[#e62235]/5 blur-[180px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] rounded-full bg-white/[0.02] blur-[180px] pointer-events-none" />

      {/* Floating Interactive Background Nodes */}
      <FloatingNodes onSelectNode={onSelectNode} />

      {/* Main Hero Viewport Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center my-auto flex flex-col items-center gap-5 sm:gap-8">
        {/* Pill-shaped Badge Above Headline */}
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-1.5 rounded-full bg-white/[0.06] backdrop-blur-xl border border-[#d9d4c7]/30 text-[11px] xs:text-xs sm:text-sm font-mono text-stone-100 hover:border-[#e62235]/60 transition-colors group cursor-pointer shadow-md max-w-full">
          <span className="w-2 h-2 rounded-full bg-[#e62235] animate-pulse shrink-0" />
          <span className="truncate sm:whitespace-normal">Cinematic Media × Bespoke Web Engineering</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#e62235] group-hover:translate-x-0.5 transition-transform shrink-0" />
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl xs:text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-extrabold tracking-tight text-white max-w-4xl leading-[1.1]">
          Engineered for <br className="hidden sm:inline" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-stone-100 to-stone-300">
            Digital Excellence
          </span>
        </h1>

        {/* Value Proposition Subtext */}
        <p className="text-sm sm:text-lg md:text-xl text-stone-200 max-w-2xl font-sans font-normal leading-relaxed px-1">
          We combine 8K RED cinema production, Hasselblad editorial photography, and bespoke zero-dependency React web platforms engineered from scratch.
        </p>

        {/* Dual Call-to-Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-xs sm:max-w-none">
          {/* Button 1: Solid White CTA with Cherry Hover Glow */}
          <button
            onClick={() => {
              if (onOpenContact) {
                onOpenContact();
              } else {
                scrollToSection('contact');
              }
            }}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#e62235] text-white font-heading font-bold text-sm sm:text-base tracking-wide shadow-[0_0_25px_rgba(230,34,53,0.6)] hover:bg-[#ff2b3f] hover:shadow-[0_0_35px_rgba(230,34,53,0.8)] active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 group"
          >
            <span>Start Your Build</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          {/* Button 2: Dark Glassmorphic Button with Visible Beige Border */}
          <button
            onClick={() => scrollToSection('work')}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#0c0b10] text-white font-heading font-medium text-sm sm:text-base border border-[#d9d4c7]/40 backdrop-blur-xl hover:bg-white/10 hover:border-white active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 group shadow-md"
          >
            <Film className="w-4 h-4 text-[#e62235]" />
            <span>Discover Case Studies</span>
          </button>
        </div>

        {/* Key Feature Capabilities Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[11px] sm:text-sm font-mono text-stone-200">
          <span className="flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#0e0d12] border border-[#d9d4c7]/30 shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#e62235] shrink-0" /> Sub-12ms Response
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#0e0d12] border border-[#d9d4c7]/30 shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#e62235] shrink-0" /> 8K HDR Cinema Master
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#0e0d12] border border-[#d9d4c7]/30 shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#e62235] shrink-0" /> Custom Code No Templates
          </span>
        </div>
      </div>

      {/* Mobile/Tablet Static Node Capabilities Cards (hidden on desktop) */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 mt-8 sm:mt-12 lg:hidden w-full">
        <div className="flex items-center justify-center gap-2 mb-3 sm:mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#e62235]" />
          <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-stone-300 font-semibold">
            System & Production Nodes
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
          {HERO_NODES.map((node) => {
            const getNodeIcon = (type: string) => {
              switch (type) {
                case 'media':
                  return <Camera className="w-4 h-4 text-[#e62235]" />;
                case 'web':
                  return <Code className="w-4 h-4 text-white" />;
                case 'system':
                  return <Server className="w-4 h-4 text-[#f5f2eb]" />;
                default:
                  return <Activity className="w-4 h-4 text-[#e62235]" />;
              }
            };

            return (
              <div
                key={node.id}
                onClick={() => onSelectNode && onSelectNode(node)}
                className="glass-card-static rounded-2xl p-3 sm:p-4 border border-[#d9d4c7]/30 bg-[#0c0b10] flex items-center justify-between gap-3 shadow-md hover:border-[#e62235]/60 transition-colors cursor-pointer active:scale-[0.99]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                    {getNodeIcon(node.type)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-heading font-bold text-white truncate">
                      {node.label}
                    </div>
                    <div className="text-[11px] sm:text-xs text-stone-300 font-sans truncate">
                      {node.subtext}
                    </div>
                  </div>
                </div>
                <div className="text-[10px] sm:text-xs font-mono font-bold text-[#e62235] px-2.5 py-1 rounded-lg bg-[#e62235]/10 border border-[#e62235]/30 shrink-0">
                  {node.value}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Partner / Client Logo Ribbon Marquee at bottom of Hero Viewport */}
      <div className="relative z-10 pt-8 sm:pt-12 mt-10 sm:mt-16">
        <div className="max-w-7xl mx-auto px-4 mb-3 sm:mb-5 text-center">
          <p className="text-[10px] sm:text-xs uppercase font-mono tracking-[0.2em] text-stone-300 font-semibold">
            Trusted by World-Class Technology & Media Pioneers
          </p>
        </div>

        {/* Logo Ribbon Marquee Container */}
        <div className="overflow-hidden py-4 flex items-center">
          <div className="flex items-center gap-12 sm:gap-16 animate-ticker w-max whitespace-nowrap">
            {CLIENT_LOGOS.concat(CLIENT_LOGOS).concat(CLIENT_LOGOS).map((logo, idx) => (
              <div
                key={`${logo.name}-${idx}`}
                className="flex items-center gap-2.5 text-stone-200 hover:text-white transition-colors cursor-pointer group shrink-0"
              >
                <span className="text-xl font-mono text-[#e62235] group-hover:scale-110 transition-transform font-bold">
                  {logo.symbol}
                </span>
                <span className="text-base font-heading font-bold tracking-tight text-stone-100">{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
