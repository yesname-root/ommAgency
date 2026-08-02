import React from 'react';
import { CaseStudy } from '../types';
import { X, ExternalLink, ArrowUpRight, CheckCircle2, Sparkles, Layers, Quote } from 'lucide-react';

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  onOpenContact: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  caseStudy,
  onClose,
  onOpenContact,
}) => {
  if (!caseStudy) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/90 backdrop-blur-2xl animate-in fade-in duration-300">
      <div className="relative w-full max-w-4xl bg-[#0a0a0f] border border-white/15 rounded-3xl overflow-hidden shadow-2xl my-auto max-h-[92vh] flex flex-col">
        {/* Header Close Bar */}
        <div className="shrink-0 flex items-center justify-between p-4 sm:p-6 bg-[#0a0a0f] backdrop-blur-xl border-b border-white/10 z-20">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="px-3 py-1 rounded-full bg-[#e62235]/15 border border-[#e62235]/40 text-[#e62235] text-[11px] sm:text-xs font-mono font-bold">
              {caseStudy.category}
            </span>
            <span className="text-[11px] sm:text-xs font-mono text-stone-300 font-semibold">{caseStudy.year} Case Study</span>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#e62235] hover:text-white active:scale-95 transition-all shrink-0"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-4 sm:p-8 space-y-6 sm:space-y-8 overflow-y-auto overscroll-contain">
          {/* Main Title & Client */}
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-stone-300 font-bold mb-1">
              Client: {caseStudy.client}
            </div>
            <h2 className="text-xl sm:text-4xl font-heading font-extrabold text-white leading-tight">
              {caseStudy.title}
            </h2>
          </div>

          {/* Hero Media Banner */}
          <div className="relative h-48 sm:h-96 rounded-2xl overflow-hidden border border-white/15">
            <img
              src={caseStudy.heroImage}
              alt={caseStudy.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between">
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {caseStudy.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-lg bg-black/85 backdrop-blur-md border border-white/25 text-[10px] sm:text-xs font-mono text-stone-100 font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Impact Results Dashboard Counter Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-2xl bg-[#121118] border border-[#d9d4c7]/30 backdrop-blur-md shadow-md">
            {caseStudy.results.map((res, i) => (
              <div key={i} className="space-y-1">
                <div className="text-2xl sm:text-3xl font-heading font-extrabold text-[#e62235]">
                  {res.value}
                </div>
                <div className="text-xs sm:text-sm font-heading font-bold text-white">{res.label}</div>
                <div className="text-xs font-mono text-stone-300 font-medium">{res.change}</div>
              </div>
            ))}
          </div>

          {/* Challenge vs Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-[#0f0e14] border border-[#d9d4c7]/30 space-y-2">
              <h3 className="text-sm font-heading font-bold text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                The Challenge
              </h3>
              <p className="text-sm text-stone-200 leading-relaxed font-sans">{caseStudy.challenge}</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0f0e14] border border-[#d9d4c7]/30 space-y-2">
              <h3 className="text-sm font-heading font-bold text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#e62235]" />
                Our Solution
              </h3>
              <p className="text-sm text-stone-200 leading-relaxed font-sans">{caseStudy.solution}</p>
            </div>
          </div>

          {/* Media Gallery Grid */}
          {caseStudy.gallery && caseStudy.gallery.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-white/50">Production Gallery</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {caseStudy.gallery.map((imgUrl, idx) => (
                  <div key={idx} className="h-48 rounded-xl overflow-hidden border border-white/10">
                    <img src={imgUrl} alt="Gallery frame" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Testimonial Quote if present */}
          {caseStudy.testimonial && (
            <div className="p-6 rounded-2xl bg-gradient-to-r from-[#e62235]/15 to-transparent border border-[#e62235]/30 space-y-3">
              <Quote className="w-6 h-6 text-[#e62235]" />
              <p className="text-sm sm:text-base font-sans italic text-white/90">
                "{caseStudy.testimonial.quote}"
              </p>
              <div className="text-xs font-heading font-bold text-white pt-2 border-t border-white/10">
                {caseStudy.testimonial.author} — <span className="text-white/60 font-normal">{caseStudy.testimonial.role}, {caseStudy.testimonial.company}</span>
              </div>
            </div>
          )}

          {/* Modal Footer Call to Action */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs font-mono text-white/50">
              Ready to replicate these metrics for your brand?
            </div>
            <button
              onClick={() => {
                onClose();
                onOpenContact();
              }}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#e62235] text-white font-heading font-bold text-xs tracking-wide shadow-[0_0_20px_rgba(230,34,53,0.5)] hover:bg-[#ff2b3f] transition-all flex items-center justify-center gap-2"
            >
              <span>Build Similar Platform</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
