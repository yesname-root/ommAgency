import React, { useState } from 'react';
import { TESTIMONIALS, CLIENT_LOGOS } from '../data/agencyData';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const currentTestimonial = TESTIMONIALS[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="trust" className="relative py-20 sm:py-32 md:py-48 bg-[#050507] scroll-mt-20">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-radial-cherry-center opacity-70 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Agency Approach Impact Blurb */}
        <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#e62235]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>OUR APPROACH</span>
          </div>
          <h2 className="text-2xl sm:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight">
            "We bridge the gap between cinematic storytelling and high-performance digital engineering."
          </h2>
          <p className="text-sm sm:text-lg text-stone-200 font-sans max-w-2xl mx-auto leading-relaxed">
            Media production alone lacks operational depth. Web development alone lacks visual soul. We combine both into a unified, high-octane agency force.
          </p>
        </div>

        {/* Client Logos Grid */}
        <div className="mb-12 sm:mb-20">
          <div className="text-center text-[10px] sm:text-xs font-mono uppercase tracking-widest text-stone-200 font-bold mb-6 sm:mb-8">
            Pioneers Who Trust Our Studio
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-4">
            {CLIENT_LOGOS.map((client, index) => (
              <div
                key={client.name}
                className="p-3 flex flex-col items-center justify-center gap-1.5 transition-all group cursor-pointer animate-float-subtle hover:scale-105"
                style={{ animationDelay: `${(index % 4) * 0.4}s` }}
              >
                <span className="text-2xl sm:text-3xl font-mono text-[#e62235] group-hover:text-white group-hover:scale-110 transition-all font-bold drop-shadow-[0_0_8px_rgba(230,34,53,0.3)]">
                  {client.symbol}
                </span>
                <span className="text-xs sm:text-sm font-heading font-bold text-stone-200 group-hover:text-white truncate max-w-full transition-colors">
                  {client.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Structure Matching Reference Image */}
        <div className="relative py-4 sm:py-6">
          {/* Soft, diffused, low intensity red ambient glow behind the component */}
          <div className="absolute inset-0 my-auto h-64 w-full max-w-3xl mx-auto bg-[#e62235]/10 rounded-full blur-[120px] pointer-events-none -z-10" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Column: Headline, Subtitle, Circular Navigation Buttons */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6 sm:space-y-8">
              <div>
                <h3 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-[1.1] mb-4">
                  From our<br />community.
                </h3>
                <p className="text-stone-300 font-sans text-sm sm:text-base leading-relaxed max-w-md">
                  Here’s what other pioneers had to say about working with OMM.
                </p>
              </div>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={handlePrev}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/20 bg-white/5 hover:bg-[#e62235] hover:border-[#e62235] text-white flex items-center justify-center transition-all duration-200 active:scale-95 shadow-md cursor-pointer"
                  aria-label="Previous quote"
                >
                  <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/20 bg-white/5 hover:bg-[#e62235] hover:border-[#e62235] text-white flex items-center justify-center transition-all duration-200 active:scale-95 shadow-md cursor-pointer"
                  aria-label="Next quote"
                >
                  <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>
            </div>

            {/* Right Column: Giant Quote Mark, Testimonial Text, Author Info */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              {/* Large quote symbol */}
              <div className="text-5xl sm:text-7xl font-serif text-[#e62235] select-none leading-none mb-3 opacity-90 drop-shadow-[0_0_12px_rgba(230,34,53,0.4)]">
                “
              </div>

              {/* Grid stack container holding all testimonials to lock height to max content */}
              <div className="grid grid-cols-1 grid-rows-1">
                {TESTIMONIALS.map((testimonial, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={testimonial.id || idx}
                      className={`col-start-1 row-start-1 flex flex-col justify-between space-y-8 transition-all duration-300 ease-in-out ${
                        isActive
                          ? 'opacity-100 pointer-events-auto z-10 translate-y-0'
                          : 'opacity-0 pointer-events-none z-0 translate-y-2 invisible'
                      }`}
                    >
                      <div className="pt-1">
                        <p className="text-xl sm:text-3xl lg:text-4xl font-sans text-stone-100 font-medium leading-snug tracking-tight">
                          {testimonial.quote}”
                        </p>
                      </div>

                      {/* Author & Project info */}
                      <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={testimonial.avatar}
                            alt={testimonial.author}
                            className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-[#e62235] shrink-0 shadow-lg"
                          />
                          <div>
                            <div className="text-base sm:text-xl font-heading font-bold text-white">
                              {testimonial.author}
                            </div>
                            <div className="text-xs sm:text-sm text-stone-400 font-sans">
                              {testimonial.role}, <span className="text-stone-200 font-medium">{testimonial.company}</span>
                            </div>
                          </div>
                        </div>

                        {testimonial.projectType && (
                          <span className="text-[11px] sm:text-xs font-mono px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-stone-300 font-medium">
                            {testimonial.projectType}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
