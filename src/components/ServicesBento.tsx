import React from 'react';
import { SERVICES } from '../data/agencyData';
import { ServiceItem } from '../types';

interface ServicesBentoProps {
  onSelectService?: (service: ServiceItem) => void;
  onOpenContact?: () => void;
}

export const ServicesBento: React.FC<ServicesBentoProps> = ({ onSelectService, onOpenContact }) => {
  return (
    <section id="services" className="relative py-12 sm:py-16 md:py-20 bg-[#050507] scroll-mt-20">
      {/* Subtle background ambient glow matching site dark theme */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-[#e62235]/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Section Header */}
        <div className="mb-8 sm:mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] font-mono text-[#e62235] tracking-widest uppercase mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e62235]" />
            <span>CORE CAPABILITIES</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-white tracking-tight">
            Bespoke Services
          </h2>
        </div>

        {/* Repeating Asymmetrical Two-Column Service Rows */}
        <div className="space-y-9 sm:space-y-12 lg:space-y-16">
          {SERVICES.map((service, index) => {
            const offerings = service.offerings || service.features;
            const thumbnails = service.thumbnails || [];

            return (
              <div
                key={service.id || index}
                className="border-b border-white/10 pb-9 sm:pb-12 lg:pb-16 last:border-b-0 last:pb-0"
              >
                <div className="flex flex-col md:flex-row gap-5 md:gap-7 lg:gap-10 items-start">
                  {/* Left Column (Approx 32–35% Width) */}
                  <div className="w-full md:w-[35%] lg:w-[32%] shrink-0">
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-heading font-bold text-white tracking-tight leading-snug">
                      {service.title}
                    </h3>

                    {/* Vertically stacked list of related service offerings */}
                    {offerings && offerings.length > 0 && (
                      <ul className="mt-3 sm:mt-4 space-y-1.5">
                        {offerings.map((offering, itemIdx) => (
                          <li
                            key={itemIdx}
                            className="flex items-center gap-2 text-stone-300 text-[11px] sm:text-xs font-sans"
                          >
                            <span className="w-1 h-1 rounded-full bg-[#e62235]/80 shrink-0" />
                            <span>{offering}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Right Column (Approx 65–68% Width) */}
                  <div className="w-full md:w-[65%] lg:w-[68%] flex flex-col justify-between pt-0.5">
                    {/* Concise descriptive paragraph */}
                    <p className="text-stone-300 text-[11px] sm:text-xs lg:text-[13.5px] font-sans leading-relaxed mb-4 sm:mb-5">
                      {service.fullDesc || service.shortDesc}
                    </p>

                    {/* Horizontal row of three equally sized square image thumbnails */}
                    {thumbnails.length > 0 && (
                      <div className="w-full grid grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
                        {thumbnails.slice(0, 3).map((imgUrl, imgIdx) => (
                          <div
                            key={imgIdx}
                            className="aspect-square w-full rounded-md overflow-hidden bg-stone-900 border border-white/10"
                          >
                            <img
                              src={imgUrl}
                              alt={`${service.title} thumbnail ${imgIdx + 1}`}
                              className="w-full h-full object-cover aspect-square"
                              loading="lazy"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
