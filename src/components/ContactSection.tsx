import React, { useState } from 'react';
import { ContactFormData } from '../types';
import { Send, CheckCircle2, Sparkles, Mail, User, FileText, ArrowRight, Clock, DollarSign } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    scope: ['Custom Web Dev'],
    budget: '$25k - $50k',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const scopeOptions = [
    'Custom Web Dev',
    '8K Videography',
    'Editorial Photography',
    'Brand Architecture',
    'Full Agency Retainer',
  ];

  const budgetOptions = ['$10k - $25k', '$25k - $50k', '$50k - $100k', '$100k+'];

  const toggleScope = (option: string) => {
    setFormData((prev) => {
      const exists = prev.scope.includes(option);
      if (exists) {
        if (prev.scope.length === 1) return prev; // keep at least 1
        return { ...prev, scope: prev.scope.filter((s) => s !== option) };
      } else {
        return { ...prev, scope: [...prev.scope, option] };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-32 md:py-48 bg-[#050507] scroll-mt-20">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-radial-cherry-center pointer-events-none opacity-60" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Title */}
        <div className="text-center space-y-3 sm:space-y-4 mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#e62235]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>LET'S BUILD TOGETHER</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
            Start Your Project
          </h2>
          <p className="text-sm sm:text-lg text-stone-200 font-sans max-w-lg mx-auto leading-relaxed">
            Tell us about your project scope. We respond within 12 hours with a clear roadmap and custom quote.
          </p>
        </div>

        {/* Contact Form Glassmorphic Box */}
        <div className="glass-card rounded-3xl p-5 sm:p-12 border border-[#d9d4c7]/30 bg-[#0c0b10] relative shadow-2xl">
          {submitted ? (
            <div className="py-8 sm:py-12 text-center space-y-6 animate-in fade-in duration-500">
              <div className="w-16 h-16 rounded-full bg-[#e62235]/20 border border-[#e62235] text-[#e62235] flex items-center justify-center mx-auto glow-cherry">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white">
                Inquiry Received
              </h3>
              <p className="text-sm sm:text-base text-stone-200 max-w-md mx-auto font-sans leading-relaxed">
                Thank you <span className="text-white font-semibold">{formData.name}</span>. Our lead director will review your scope ({formData.scope.join(', ')}) and reach out to <span className="text-white font-semibold">{formData.email}</span> within 12 hours.
              </p>

              <div className="p-4 rounded-2xl bg-[#14131a] border border-[#d9d4c7]/30 text-left max-w-md mx-auto text-xs font-mono space-y-2">
                <div className="text-stone-300 uppercase tracking-widest text-[10px] font-bold">Project Details</div>
                <div className="text-white">Scope: {formData.scope.join(' + ')}</div>
                <div className="text-white">Budget Bracket: {formData.budget}</div>
                <div className="text-stone-300 truncate">Note: "{formData.message || 'No additional notes'}"</div>
              </div>

              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 rounded-full bg-white/10 text-white font-heading text-xs hover:bg-white/20 active:scale-95 transition-all border border-white/20"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
              {/* Row 1: Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-2">
                  <label className="block text-xs sm:text-sm font-mono text-stone-200 font-semibold uppercase tracking-wider">
                    Your Name <span className="text-[#e62235]">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-stone-300 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Marcus Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-11 pr-4 py-3 sm:py-3.5 rounded-xl bg-[#121118] border border-[#d9d4c7]/40 text-white placeholder-stone-400 text-sm sm:text-base focus:outline-none focus:border-[#f5f2eb] focus:ring-1 focus:ring-[#f5f2eb] transition-all shadow-inner"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs sm:text-sm font-mono text-stone-200 font-semibold uppercase tracking-wider">
                    Work Email <span className="text-[#e62235]">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-stone-300 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      required
                      placeholder="marcus@cortex.io"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-11 pr-4 py-3 sm:py-3.5 rounded-xl bg-[#121118] border border-[#d9d4c7]/40 text-white placeholder-stone-400 text-sm sm:text-base focus:outline-none focus:border-[#f5f2eb] focus:ring-1 focus:ring-[#f5f2eb] transition-all shadow-inner"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Selectable Project Scope Pills */}
              <div className="space-y-3">
                <label className="block text-xs sm:text-sm font-mono text-stone-200 font-semibold uppercase tracking-wider">
                  Project Scope (Select all that apply)
                </label>
                <div className="flex flex-wrap gap-2 sm:gap-2.5">
                  {scopeOptions.map((option) => {
                    const isSelected = formData.scope.includes(option);
                    return (
                      <button
                        type="button"
                        key={option}
                        onClick={() => toggleScope(option)}
                        className={`px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl text-xs sm:text-sm font-mono transition-all duration-200 border ${
                          isSelected
                            ? 'bg-[#e62235] border-[#e62235] text-white font-semibold shadow-[0_0_15px_rgba(230,34,53,0.4)]'
                            : 'bg-[#121118] border-[#d9d4c7]/35 text-stone-200 hover:border-[#f5f2eb]/70 hover:text-white'
                        }`}
                      >
                        {isSelected ? '✓ ' : '+ '}{option}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 3: Budget Bracket Selection */}
              <div className="space-y-3">
                <label className="block text-xs sm:text-sm font-mono text-stone-200 font-semibold uppercase tracking-wider">
                  Estimated Budget Bracket
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                  {budgetOptions.map((bracket) => (
                    <button
                      type="button"
                      key={bracket}
                      onClick={() => setFormData({ ...formData, budget: bracket })}
                      className={`p-2.5 sm:p-3 rounded-xl text-[11px] sm:text-sm font-mono border text-center transition-all ${
                        formData.budget === bracket
                          ? 'bg-[#f5f2eb]/20 border-[#f5f2eb] text-white font-bold shadow-[0_0_12px_rgba(245,242,235,0.25)]'
                          : 'bg-[#121118] border-[#d9d4c7]/30 text-stone-200 hover:border-[#f5f2eb]/60'
                      }`}
                    >
                      {bracket}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 4: Message / Key Details */}
              <div className="space-y-2">
                <label className="block text-xs sm:text-sm font-mono text-stone-200 font-semibold uppercase tracking-wider">
                  Project Brief / Target Deadlines
                </label>
                <div className="relative">
                  <FileText className="w-4 h-4 text-stone-300 absolute left-4 top-4 pointer-events-none" />
                  <textarea
                    rows={4}
                    placeholder="Describe target goals, feature specs, or desired filming timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 sm:py-3.5 rounded-xl bg-[#121118] border border-[#d9d4c7]/40 text-white placeholder-stone-400 text-sm sm:text-base focus:outline-none focus:border-[#f5f2eb] focus:ring-1 focus:ring-[#f5f2eb] transition-all resize-none shadow-inner"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 sm:py-4 rounded-2xl bg-[#e62235] hover:bg-[#ff2b3f] active:scale-[0.99] text-white font-heading font-extrabold text-sm sm:text-base tracking-wider uppercase transition-all duration-300 shadow-[0_0_25px_rgba(230,34,53,0.6)] hover:shadow-[0_0_35px_rgba(230,34,53,0.8)] flex items-center justify-center gap-2 group disabled:opacity-50"
              >
                {loading ? (
                  <span>Sending Inquiry...</span>
                ) : (
                  <>
                    <span>Send Project Inquiry</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
