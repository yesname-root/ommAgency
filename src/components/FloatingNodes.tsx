import React, { useState } from 'react';
import { HERO_NODES } from '../data/agencyData';
import { FloatingNodeData } from '../types';
import { Activity, Camera, Code, Server, Sparkles, ChevronRight } from 'lucide-react';

interface FloatingNodesProps {
  onSelectNode?: (node: FloatingNodeData) => void;
}

export const FloatingNodes: React.FC<FloatingNodesProps> = ({ onSelectNode }) => {
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'media':
        return <Camera className="w-3.5 h-3.5 text-[#e62235]" />;
      case 'web':
        return <Code className="w-3.5 h-3.5 text-white" />;
      case 'system':
        return <Server className="w-3.5 h-3.5 text-beige-muted" />;
      default:
        return <Activity className="w-3.5 h-3.5 text-[#e62235]" />;
    }
  };

  return (
    <div className="hidden lg:block absolute inset-0 pointer-events-none select-none overflow-hidden">
      {/* SVG Connecting Wires */}
      <svg className="absolute inset-0 w-full h-full text-white/10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cherryLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e62235" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.2" />
          </linearGradient>
          <radialGradient id="cherryDotGlow">
            <stop offset="0%" stopColor="#e62235" stopOpacity="1" />
            <stop offset="100%" stopColor="#e62235" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Dynamic Curved Wires between nodes */}
        {HERO_NODES.map((source) => {
          return source.connections.map((targetId) => {
            const target = HERO_NODES.find((n) => n.id === targetId);
            if (!target) return null;

            const isHighlighted =
              hoveredNodeId === source.id ||
              hoveredNodeId === target.id;

            // Generate smooth bezier curve path
            const startX = source.x;
            const startY = source.y;
            const endX = target.x;
            const endY = target.y;
            const midX = (startX + endX) / 2;

            const dPath = `M ${startX}% ${startY}% C ${midX}% ${startY}%, ${midX}% ${endY}%, ${endX}% ${endY}%`;

            return (
              <g key={`${source.id}-${target.id}`}>
                {/* Background thin faint wire */}
                <path
                  d={dPath}
                  fill="none"
                  stroke={isHighlighted ? 'url(#cherryLineGrad)' : 'rgba(255, 255, 255, 0.08)'}
                  strokeWidth={isHighlighted ? '1.5' : '1'}
                  strokeDasharray={isHighlighted ? 'none' : '3 3'}
                  className="transition-all duration-500"
                />

                {/* Animated glowing pulse traveling along wire if active */}
                {isHighlighted && (
                  <circle r="3" fill="#e62235" className="glow-cherry">
                    <animateMotion path={dPath} dur="3s" repeatCount="indefinite" />
                  </circle>
                )}
              </g>
            );
          });
        })}
      </svg>

      {/* Floating Node Cards & Interactive Buttons */}
      {HERO_NODES.map((node, index) => {
        const isHovered = hoveredNodeId === node.id;
        const isRightSide = node.x > 50;
        const floatAnimClass = `animate-float-node-${(index % 4) + 1}`;

        return (
          <div
            key={node.id}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto group z-20 ${floatAnimClass} pause-on-hover`}
            onMouseEnter={() => {
              setHoveredNodeId(node.id);
              if (onSelectNode) onSelectNode(node);
            }}
            onMouseLeave={() => setHoveredNodeId(null)}
            onClick={(e) => {
              e.stopPropagation();
              setHoveredNodeId((prev) => (prev === node.id ? null : node.id));
              if (onSelectNode) onSelectNode(node);
            }}
          >
            {/* Ambient Background Glow on Hover */}
            <div
              className={`absolute -inset-6 rounded-full bg-[#e62235]/30 blur-xl pointer-events-none transition-opacity duration-500 ${
                isHovered ? 'opacity-100 scale-125' : 'opacity-0 scale-75'
              }`}
            />

            {/* Main Interactive Node Anchor */}
            <div className={`relative cursor-pointer flex items-center gap-2.5 ${isRightSide ? 'flex-row-reverse' : 'flex-row'}`}>
              {/* Glowing Icon Circle */}
              <div
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center backdrop-blur-xl transition-all duration-300 relative z-10 shrink-0 ${
                  isHovered
                    ? 'bg-[#e62235] text-white shadow-[0_0_25px_rgba(230,34,53,0.95)] scale-110 border border-white/40'
                    : 'bg-black/85 border border-white/20 text-white/80 hover:border-[#e62235]/70 hover:text-white shadow-[0_4px_16px_rgba(0,0,0,0.6)]'
                }`}
              >
                {getNodeIcon(node.type)}

                {/* Pulsating Ping Ring on Hover */}
                {isHovered && (
                  <span className="absolute -inset-1.5 rounded-full bg-[#e62235]/50 animate-ping pointer-events-none" />
                )}
              </div>

              {/* Small Visible Preview Title Tag (Shows node title & expectation before hover) */}
              <div className="hidden sm:flex items-center">
                <div
                  className={`px-3 py-1.5 rounded-full text-xs font-mono leading-none backdrop-blur-xl border transition-all duration-300 flex items-center gap-2 whitespace-nowrap shadow-md ${
                    isHovered
                      ? 'bg-black/95 border-[#e62235] text-white shadow-[0_0_20px_rgba(230,34,53,0.4)]'
                      : 'bg-black/75 border-white/15 text-white/85 hover:border-white/30'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e62235] animate-pulse shrink-0" />
                  <span className="font-semibold leading-none">{node.label}</span>
                  <span className="text-[10px] uppercase tracking-wider text-white/40 font-mono leading-none ml-0.5">
                    · Hover
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Detail Card (Appears smoothly on Hover, Disappears on Mouse Leave) */}
            <div
              className={`absolute top-11 w-48 sm:w-56 max-w-[calc(100vw-2rem)] p-3 sm:p-3.5 rounded-2xl bg-black/95 backdrop-blur-2xl border border-[#e62235]/60 shadow-[0_12px_40px_rgba(230,34,53,0.35)] z-30 transition-all duration-300 ${
                isRightSide ? 'right-0' : 'left-0'
              } ${
                isHovered
                  ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
              }`}
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2">
                <span className="text-[10px] uppercase font-mono tracking-wider text-[#e62235] font-semibold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Node Specifications
                </span>
                <span className="text-[9px] text-white/40 font-mono">#{node.id}</span>
              </div>
              
              <div className="text-xs font-heading font-bold text-white mb-0.5">{node.label}</div>
              <div className="text-[11px] text-white/70 mb-2.5 leading-tight">{node.subtext}</div>
              
              <div className="flex items-center justify-between text-[10px] font-mono bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/10">
                <span className="text-white/50">Performance:</span>
                <span className="text-[#e62235] font-bold">{node.value}</span>
              </div>
            </div>
          </div>
        );
      })}


    </div>
  );
};
