import React, { useState, useEffect, useRef } from 'react';
import { CASE_STUDIES, AGENCY_STATS } from '../data/agencyData';
import { CaseStudy } from '../types';
import { CaseStudyModal } from './CaseStudyModal';
import { RpmGauge } from './RpmGauge';
import { Sparkles, ArrowUpRight, ShieldCheck, Activity } from 'lucide-react';

interface CaseStudiesProps {
  onOpenContact: () => void;
}

interface StatCardProps {
  stat: {
    label: string;
    value: string;
    note: string;
  };
  index: number;
}

const StatCard: React.FC<StatCardProps> = ({ stat, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [displayValue, setDisplayValue] = useState<string>('');
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      setDisplayValue(stat.value);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [stat.value]);

  useEffect(() => {
    if (!isVisible) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayValue(stat.value);
      return;
    }

    // Parse value for numeric count-up
    const match = stat.value.match(/^([^0-9.]*)([0-9.]+)(.*)$/);
    if (!match) {
      setDisplayValue(stat.value);
      return;
    }

    const prefix = match[1] || '';
    const numericTarget = parseFloat(match[2]);
    const suffix = match[3] || '';
    const decimals = match[2].includes('.') ? match[2].split('.')[1].length : 0;

    let animationFrameId: number;
    let startTime: number | null = null;
    const duration = 800; // 800ms duration requirement

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Smooth ease-out cubic curve
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = numericTarget * easeProgress;

      setDisplayValue(`${prefix}${currentVal.toFixed(decimals)}${suffix}`);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setDisplayValue(stat.value); // Lock exact end value
      }
    };

    // Stagger initial count-up slightly based on card index
    const timeoutId = setTimeout(() => {
      animationFrameId = requestAnimationFrame(animate);
    }, index * 100);

    return () => {
      clearTimeout(timeoutId);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible, stat.value, index]);

  return (
    <div
      ref={cardRef}
      style={{
        transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
      }}
      className={`group rounded-2xl p-6 sm:p-7 md:p-8 border border-[#d9d4c7]/30 bg-[#0c0b10] hover:bg-[#14121b] hover:border-[#e62235]/80 hover:-translate-y-[4px] hover:shadow-[0_8px_30px_rgba(230,34,53,0.20)] transition-all duration-250 ease-out motion-reduce:hover:translate-y-0 motion-reduce:transition-none flex flex-col justify-between shadow-md cursor-default select-none ${
        isVisible
          ? 'opacity-100 translate-y-0 duration-500'
          : 'opacity-0 translate-y-[12px] duration-500'
      }`}
    >
      <div>
        <div className="text-[11px] sm:text-xs font-mono text-stone-300 font-semibold uppercase tracking-wider mb-3 sm:mb-4 group-hover:text-stone-200 transition-colors">
          {stat.label}
        </div>
        <div className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white mb-2 sm:mb-3 tracking-tight">
          {displayValue || stat.value}
        </div>
      </div>
      <div className="text-xs sm:text-sm font-sans text-[#e62235] font-semibold leading-relaxed group-hover:text-[#ff384c] transition-colors mt-2">
        {stat.note}
      </div>
    </div>
  );
};

export const CaseStudies: React.FC<CaseStudiesProps> = ({ onOpenContact }) => {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);

  const filteredStudies = CASE_STUDIES;

  return (
    <section id="work" className="relative py-20 sm:py-32 md:py-48 bg-[#050507] overflow-hidden scroll-mt-20">
      {/* Background ambient radial gradients */}
      <div className="absolute top-1/3 left-0 w-[600px] h-[600px] rounded-full bg-[#e62235]/10 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#e62235] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SELECTED WORK & CASE STUDIES</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
              High-Impact Deliverables
            </h2>
          </div>
        </div>

        {/* Dashboard Stat Counter Bar - Optimized 4-column metric cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {AGENCY_STATS.map((stat, idx) => (
            <StatCard key={idx} stat={stat} index={idx} />
          ))}
        </div>

        {/* Case Studies Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16 items-stretch">
          {filteredStudies.map((study) => (
            <div
              key={study.id}
              onClick={() => setSelectedCaseStudy(study)}
              className="rounded-3xl overflow-hidden group cursor-pointer flex flex-col justify-between border border-[#d9d4c7]/30 bg-[#0a0a0f] hover:bg-[#12111a] hover:border-[#d9d4c7]/60 hover:-translate-y-[2px] transition-all duration-[220ms] ease-out shadow-xl h-full motion-reduce:hover:translate-y-0"
            >
              {/* Media Thumbnail Container with Circular Graphic Overlay */}
              <div className="relative h-52 sm:h-60 md:h-64 overflow-hidden bg-[#0a0a0f] border-b border-white/10">
                <img
                  src={study.heroImage}
                  alt={study.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] group-hover:brightness-[1.03] transition-all duration-[350ms] ease-out motion-reduce:group-hover:scale-100"
                />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-black/85 backdrop-blur-md border border-white/20 text-xs font-mono text-white font-medium">
                    {study.category}
                  </span>
                </div>

                {/* Circular Radar Graphic Element Overlay */}
                <div className="absolute bottom-4 right-4 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/30 bg-black/80 backdrop-blur-md flex items-center justify-center text-white transition-colors duration-[220ms] ease-out">
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-[220ms] ease-out group-hover:translate-x-[2px] group-hover:-translate-y-[2px] motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
                </div>
              </div>

              {/* Card Text Content */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2">
                  <div className="text-xs font-mono text-[#e62235] font-bold">{study.client} · {study.year}</div>
                  <h3 className="text-xl font-heading font-bold text-white group-hover:text-white transition-colors leading-snug">
                    {study.title}
                  </h3>
                  <p className="text-sm text-stone-300 line-clamp-2 font-sans leading-relaxed pt-0.5">
                    {study.summary}
                  </p>
                </div>

                {/* Key Metric Highlights */}
                <div className="pt-5 border-t border-white/10 grid grid-cols-2 gap-3 text-xs font-mono mt-auto">
                  {study.results.slice(0, 2).map((r, i) => (
                    <div key={i} className="bg-white/5 group-hover:bg-white/[0.08] p-3 rounded-xl border border-white/10 transition-colors duration-[220ms]">
                      <div className="text-[#e62235] font-bold text-sm sm:text-base">{r.value}</div>
                      <div className="text-[11px] sm:text-xs text-stone-300 font-sans mt-0.5">{r.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dashboard Interactive Circular Graphic Display */}
        <div id="experience" className="glass-card-static rounded-3xl p-6 sm:p-10 border border-[#d9d4c7]/30 bg-gradient-to-r from-black via-[#0d0d12] to-black relative overflow-hidden scroll-mt-28 shadow-2xl">
          {/* Breathing Radial Green Background Gradient */}
          <div className="absolute inset-0 bg-radial-emerald-center pointer-events-none animate-radial-breathe" />

          {/* Faint Background Arcs with Ultra-Slow Parallax Motion */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full border border-white/15 pointer-events-none animate-arc-drift-1" />
          <div className="absolute -right-10 -bottom-10 w-60 h-60 rounded-full border border-[#10b981]/30 pointer-events-none animate-arc-drift-2" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Column Text */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#10b981]/15 border border-[#10b981]/30 text-xs font-mono text-[#10b981] font-bold animate-green-accent-breath">
                <Activity className="w-3.5 h-3.5 text-[#10b981] animate-green-glow-text" />
                <span className="animate-green-glow-text">REAL-TIME AUDIT & LAUNCH</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-heading font-extrabold text-white">
                Engineered Speed & Reliability
              </h3>
              <p className="text-base text-stone-200 font-sans max-w-lg leading-relaxed">
                Save your team's precious launch window. Our integrated media-and-code pipeline replaces lengthy manual revisions with automated performance audits and cinema color pipelines.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm font-mono text-stone-200 font-medium">
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-[#10b981] animate-green-glow-text" /> <span className="animate-green-glow-text text-[#10b981]">98.2%</span> World-Class Performance</span>
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-[#10b981] animate-green-glow-text" /> <span className="animate-green-glow-text text-[#10b981]">Sub-12ms</span> Latency</span>
              </div>
            </div>

            {/* Right Column Circular Dashboard Widget with Car RPM Rev Animation */}
            <div className="lg:col-span-5 flex justify-center py-4">
              <RpmGauge value="99.9%" targetRpm={6.8} subtitle="Uptime & Acceleration" badgeLabel="Verified Engine" />
            </div>
          </div>
        </div>
      </div>

      {/* Modal View for Case Study Details */}
      <CaseStudyModal
        caseStudy={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onOpenContact={onOpenContact}
      />
    </section>
  );
};
