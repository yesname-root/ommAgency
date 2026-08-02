import React, { useState, useEffect } from 'react';

interface RpmGaugeProps {
  value?: string;
  targetRpm?: number; // 0 to 8 x1000 RPM
  subtitle?: string;
  badgeLabel?: string;
}

export const RpmGauge: React.FC<RpmGaugeProps> = ({
  value = '99.9%',
  targetRpm = 6.8,
  subtitle = 'Uptime & Acceleration',
  badgeLabel = 'Verified Engine',
}) => {
  const [currentRpm, setCurrentRpm] = useState(0.8); // Start at idle

  // Smooth entrance & idle rumble
  useEffect(() => {
    // Initial smooth sweep to target RPM
    const timer = setTimeout(() => {
      setCurrentRpm(targetRpm);
    }, 300);

    return () => clearTimeout(timer);
  }, [targetRpm]);

  // Dynamic subtle idle vibration/live engine pulse
  useEffect(() => {
    const interval = setInterval(() => {
      // Micro fluctuation ±0.06 RPM around base target
      const fluctuation = (Math.sin(Date.now() / 250) * 0.05) + (Math.cos(Date.now() / 400) * 0.03);
      setCurrentRpm(Math.min(8, Math.max(0, targetRpm + fluctuation)));
    }, 50);

    return () => clearInterval(interval);
  }, [targetRpm]);

  // Convert RPM (0 to 8) to Angle in degrees
  // 0 RPM = 135 deg (bottom left), 8 RPM = 405 deg (bottom right). Total span = 270 deg.
  const rpmToAngle = (rpm: number) => {
    const clamped = Math.min(8, Math.max(0, rpm));
    return 135 + (clamped / 8) * 270;
  };

  const needleAngle = rpmToAngle(currentRpm);

  // Ticks & Labels calculation inside 300x300 viewBox
  const tickMarkers = Array.from({ length: 9 }).map((_, i) => {
    const rpmVal = i; // 0, 1, 2, ... 8
    const angleDeg = 135 + (rpmVal / 8) * 270;
    const angleRad = (angleDeg * Math.PI) / 180;

    const cx = 150;
    const cy = 150;
    const outerR = 132;
    const innerR = 118;
    const labelR = 102;

    const x1 = cx + outerR * Math.cos(angleRad);
    const y1 = cy + outerR * Math.sin(angleRad);
    const x2 = cx + innerR * Math.cos(angleRad);
    const y2 = cy + innerR * Math.sin(angleRad);

    const lx = cx + labelR * Math.cos(angleRad);
    const ly = cy + labelR * Math.sin(angleRad);

    const isRedline = rpmVal >= 7;

    return {
      rpmVal,
      angleDeg,
      x1,
      y1,
      x2,
      y2,
      lx,
      ly,
      isRedline,
    };
  });

  // Minor sub-ticks (3 ticks between each major integer)
  const minorTicks = Array.from({ length: 32 }).map((_, i) => {
    const rpmVal = (i + 1) * 0.25;
    if (rpmVal % 1 === 0) return null;
    const angleDeg = 135 + (rpmVal / 8) * 270;
    const angleRad = (angleDeg * Math.PI) / 180;

    const cx = 150;
    const cy = 150;
    const outerR = 132;
    const innerR = 124;

    return {
      x1: cx + outerR * Math.cos(angleRad),
      y1: cy + outerR * Math.sin(angleRad),
      x2: cx + innerR * Math.cos(angleRad),
      y2: cy + innerR * Math.sin(angleRad),
      isRedline: rpmVal >= 6.5,
    };
  }).filter(Boolean);

  // SVG Arc calculation helpers
  const describeArc = (cx: number, cy: number, radius: number, startAngle: number, endAngle: number) => {
    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    const x1 = cx + radius * Math.cos(startRad);
    const y1 = cy + radius * Math.sin(startRad);
    const x2 = cx + radius * Math.cos(endRad);
    const y2 = cy + radius * Math.sin(endRad);

    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';

    return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`;
  };

  const totalTrackArc = describeArc(150, 150, 132, 135, 405);
  const redlineArc = describeArc(150, 150, 132, 135 + (6.5 / 8) * 270, 405); // 6.5 to 8 RPM red band
  const progressArc = describeArc(150, 150, 132, 135, rpmToAngle(currentRpm));

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      {/* Outer Ambient Glow & Ripple Effects */}
      <div className="absolute inset-0 rounded-full bg-[#00FFCC]/15 filter blur-3xl pointer-events-none animate-meter-glow" />
      <div className="absolute -inset-4 rounded-full border border-[#00FFCC]/20 pointer-events-none animate-meter-ripple-1" />
      <div className="absolute -inset-4 rounded-full border border-[#00FFCC]/20 pointer-events-none animate-meter-ripple-2" />

      {/* Main Circular Gauge Card Container */}
      <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-[#0D1117] p-2.5 shadow-[0_0_50px_rgba(0,255,204,0.2)] border border-white/10 flex items-center justify-center">

        {/* 1. Sleek Metallic Silver Outer Bezel Rim */}
        <div className="absolute inset-1 rounded-full p-[3px] bg-gradient-to-tr from-slate-800 via-slate-400 via-slate-700 to-slate-300 shadow-[inset_0_2px_8px_rgba(0,0,0,0.9),0_4px_15px_rgba(0,0,0,0.8)] pointer-events-none z-10">
          <div className="w-full h-full rounded-full bg-[#080B0E] border border-black/80" />
        </div>

        {/* 2. Thin Orbit Scanning Ring */}
        <div
          className="absolute inset-2 rounded-full pointer-events-none z-20 animate-scan-ring"
          style={{
            background: 'conic-gradient(from 0deg, rgba(0,255,204,0.8) 0deg, rgba(255,255,255,0.4) 15deg, transparent 60deg, transparent 360deg)',
            WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 1px))',
            mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 1px))'
          }}
        />

        {/* 3. Metallic Traveling Highlight */}
        <div className="absolute inset-2 rounded-full pointer-events-none overflow-hidden z-20">
          <div
            className="w-full h-full rounded-full animate-traveling-highlight"
            style={{
              background: 'conic-gradient(from 0deg, transparent 0deg, transparent 270deg, rgba(255,255,255,0.9) 320deg, rgba(0,255,204,0.9) 350deg, transparent 360deg)',
              WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 1px))',
              mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 1px))'
            }}
          />
        </div>

        {/* 4. SVG Tachometer Gauge Surface */}
        <svg
          viewBox="0 0 300 300"
          className="w-full h-full relative z-20 overflow-visible"
        >
          <defs>
            {/* Neon Mint Gradient */}
            <linearGradient id="neonMintGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00FFCC" />
              <stop offset="50%" stopColor="#00E599" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>

            {/* Redline Arc Gradient */}
            <linearGradient id="redlineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>

            {/* Glowing Drop Shadows */}
            <filter id="neon-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="red-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background Track Arc */}
          <path
            d={totalTrackArc}
            fill="none"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* DISTINCT RED REDLINE BAND (6.5 to 8 RPM) */}
          <path
            d={redlineArc}
            fill="none"
            stroke="url(#redlineGrad)"
            strokeWidth="9"
            strokeLinecap="round"
            filter="url(#red-glow)"
            opacity="0.9"
          />

          {/* DYNAMIC NEON PROGRESS ARC */}
          {currentRpm > 0 && (
            <path
              d={progressArc}
              fill="none"
              stroke="url(#neonMintGrad)"
              strokeWidth="7"
              strokeLinecap="round"
              filter="url(#neon-glow)"
              style={{
                transition: 'd 0.08s ease-out',
              }}
            />
          )}

          {/* Minor Sub-tick Marks */}
          {minorTicks.map((tick, idx) => (
            <line
              key={`minor-${idx}`}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              stroke={tick.isRedline ? '#EF4444' : 'rgba(255, 255, 255, 0.22)'}
              strokeWidth="1.5"
            />
          ))}

          {/* Major Tick Marks & Numbers (0 to 8 x1000 RPM) */}
          {tickMarkers.map((t) => (
            <g key={`major-${t.rpmVal}`}>
              <line
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke={t.isRedline ? '#EF4444' : '#FFFFFF'}
                strokeWidth={t.isRedline ? '3' : '2.5'}
                filter={t.isRedline ? 'url(#red-glow)' : undefined}
              />
              <text
                x={t.lx}
                y={t.ly}
                textAnchor="middle"
                dominantBaseline="central"
                fill={t.isRedline ? '#EF4444' : '#E2E8F0'}
                fontSize="12"
                fontWeight="800"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
                className="select-none"
                filter={t.isRedline ? 'url(#red-glow)' : undefined}
              >
                {t.rpmVal}
              </text>
            </g>
          ))}

          {/* X1000 RPM Subtitle placed near bottom inner edge */}
          <text
            x="150"
            y="232"
            textAnchor="middle"
            fill="rgba(255, 255, 255, 0.45)"
            fontSize="8"
            fontWeight="700"
            letterSpacing="2"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
          >
            x1000 RPM
          </text>

          {/* 5. Sleek Perimeter Gauge Pointer Needle (Renders along outer rim from r=108 to r=132 so it NEVER obscures center text) */}
          <g
            style={{
              transform: `rotate(${needleAngle}deg)`,
              transformOrigin: '150px 150px',
              transition: 'transform 0.08s ease-out',
            }}
          >
            {/* Outer Needle Stem (from x=258 to x=282) */}
            <line
              x1="258"
              y1="150"
              x2="282"
              y2="150"
              stroke="#00FFCC"
              strokeWidth="3.5"
              strokeLinecap="round"
              filter="url(#neon-glow)"
            />
            {/* Glowing Pointer Arrow Head */}
            <polygon
              points="255,147 283,150 255,153"
              fill="url(#neonMintGrad)"
            />
          </g>
        </svg>

        {/* 6. Central Digital Readout Content Overlay (Z-Index 30 - 100% Legibility & Priority) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none px-4 text-center">
          {/* Subtitle Top */}
          <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.25em] text-slate-400 font-bold mb-1">
            PERFORMANCE RPM
          </span>

          {/* Main Metric Value ("99.9%" Highlight) */}
          <span className="text-4xl sm:text-5xl font-mono font-black text-[#00FFCC] drop-shadow-[0_0_20px_rgba(0,255,204,0.95)] tracking-tight my-0.5 animate-text-pulse">
            {value}
          </span>

          {/* Subtitle Label */}
          <span className="text-[11px] sm:text-xs font-mono text-slate-300 font-medium mt-0.5 mb-2.5">
            {subtitle}
          </span>

          {/* Badge Button with Solid Green Dot Indicator */}
          <div className="px-3.5 py-1 rounded-full bg-[#080D12]/90 text-[11px] font-mono text-emerald-300 border border-[#00FFCC]/40 font-semibold relative overflow-hidden inline-flex items-center shadow-[0_0_15px_rgba(0,255,204,0.25)] animate-green-accent-breath">
            <span className="relative z-10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00FFCC] shadow-[0_0_8px_#00FFCC]" />
              <span className="text-stone-100 font-medium">{badgeLabel}</span>
            </span>
            <div className="absolute top-0 bottom-0 w-8 bg-gradient-to-r from-transparent via-cyan-200/50 to-transparent animate-shimmer-sweep pointer-events-none" />
          </div>
        </div>

        {/* Floating Particles Around Gauge */}
        <div className="absolute -top-3 left-8 w-1.5 h-1.5 rounded-full bg-[#00FFCC] animate-particle-1 pointer-events-none shadow-[0_0_6px_#00FFCC]" />
        <div className="absolute top-6 -right-3 w-1 h-1 rounded-full bg-white animate-particle-2 pointer-events-none shadow-[0_0_4px_#fff]" />
        <div className="absolute top-1/2 -right-6 w-1.5 h-1.5 rounded-full bg-[#00FFCC] animate-particle-3 pointer-events-none shadow-[0_0_6px_#00FFCC]" />
        <div className="absolute -bottom-3 right-10 w-1 h-1 rounded-full bg-white animate-particle-4 pointer-events-none shadow-[0_0_4px_#fff]" />
        <div className="absolute -bottom-2 left-12 w-1.5 h-1.5 rounded-full bg-[#00FFCC] animate-particle-5 pointer-events-none shadow-[0_0_6px_#00FFCC]" />
        <div className="absolute top-1/3 -left-5 w-1 h-1 rounded-full bg-white animate-particle-6 pointer-events-none shadow-[0_0_4px_#fff]" />
      </div>
    </div>
  );
};

