import React from 'react';
import { CardIconType, CardThemeColor } from '../../types';

interface ProjectGraphicProps {
  iconType: CardIconType;
  themeColor: CardThemeColor;
}

export const ProjectGraphic: React.FC<ProjectGraphicProps> = ({ iconType, themeColor }) => {
  // Color presets for strokes and glows
  const colorMap: Record<CardThemeColor, { stroke: string; glow: string; fill: string }> = {
    amber: { stroke: '#F59E0B', glow: 'rgba(245, 158, 11, 0.4)', fill: 'rgba(245, 158, 11, 0.12)' },
    cyan: { stroke: '#06B6D4', glow: 'rgba(6, 182, 212, 0.4)', fill: 'rgba(6, 182, 212, 0.12)' },
    red: { stroke: '#E50914', glow: 'rgba(229, 9, 20, 0.45)', fill: 'rgba(229, 9, 20, 0.15)' },
    purple: { stroke: '#A855F7', glow: 'rgba(168, 85, 247, 0.4)', fill: 'rgba(168, 85, 247, 0.12)' },
    emerald: { stroke: '#10B981', glow: 'rgba(16, 185, 129, 0.4)', fill: 'rgba(16, 185, 129, 0.12)' },
    rose: { stroke: '#F43F5E', glow: 'rgba(244, 63, 94, 0.4)', fill: 'rgba(244, 63, 94, 0.12)' },
    lime: { stroke: '#84CC16', glow: 'rgba(132, 204, 22, 0.4)', fill: 'rgba(132, 204, 22, 0.12)' },
    orange: { stroke: '#F97316', glow: 'rgba(249, 115, 22, 0.4)', fill: 'rgba(249, 115, 22, 0.12)' },
    blue: { stroke: '#3B82F6', glow: 'rgba(59, 130, 246, 0.4)', fill: 'rgba(59, 130, 246, 0.12)' },
    indigo: { stroke: '#6366F1', glow: 'rgba(99, 102, 241, 0.4)', fill: 'rgba(99, 102, 241, 0.12)' },
    teal: { stroke: '#14B8A6', glow: 'rgba(20, 184, 166, 0.4)', fill: 'rgba(20, 184, 166, 0.12)' },
  };

  const c = colorMap[themeColor] || colorMap.amber;

  switch (iconType) {
    case 'credit-card':
      return (
        <svg viewBox="0 0 280 160" className="w-full h-full" fill="none">
          {/* Connecting circuit network lines in background */}
          <path d="M40 130 L90 100 L160 135 L230 110" stroke={c.stroke} strokeWidth="1.5" strokeOpacity="0.4" />
          <circle cx="40" cy="130" r="4" fill={c.stroke} fillOpacity="0.5" />
          <circle cx="90" cy="100" r="4" fill={c.stroke} fillOpacity="0.6" />
          <circle cx="160" cy="135" r="5" fill={c.stroke} fillOpacity="0.8" />
          <circle cx="230" cy="110" r="4" fill={c.stroke} fillOpacity="0.5" />

          {/* Glowing wireframe credit card */}
          <rect
            x="70"
            y="25"
            width="140"
            height="85"
            rx="12"
            stroke={c.stroke}
            strokeWidth="2.5"
            style={{ filter: `drop-shadow(0 0 10px ${c.glow})` }}
          />
          {/* Card chip */}
          <rect x="90" y="45" width="22" height="18" rx="4" stroke={c.stroke} strokeWidth="1.8" fill={c.fill} />
          {/* Card magnetic stripe / line */}
          <line x1="90" y1="85" x2="185" y2="85" stroke={c.stroke} strokeWidth="2.5" strokeDasharray="6 4" strokeLinecap="round" />
        </svg>
      );

    case 'multi-tenant':
      return (
        <svg viewBox="0 0 280 160" className="w-full h-full" fill="none">
          {/* 3x3 App Blocks Grid */}
          <g transform="translate(60, 20)">
            {[0, 1, 2].map((row) =>
              [0, 1, 2].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={col * 34}
                  y={row * 30}
                  width="26"
                  height="22"
                  rx="6"
                  stroke={c.stroke}
                  strokeWidth="2"
                  fill={row === 1 && col === 1 ? c.fill : 'none'}
                  style={{ filter: `drop-shadow(0 0 6px ${c.glow})` }}
                />
              ))
            )}
          </g>
          {/* Developer Mascot / Bot */}
          <g transform="translate(190, 85)">
            <rect x="0" y="0" width="34" height="28" rx="8" stroke={c.stroke} strokeWidth="2" fill={c.fill} />
            <circle cx="11" cy="14" r="3" fill={c.stroke} />
            <circle cx="23" cy="14" r="3" fill={c.stroke} />
            <line x1="8" y1="22" x2="26" y2="22" stroke={c.stroke} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="17" y1="-6" x2="17" y2="0" stroke={c.stroke} strokeWidth="2" />
            <circle cx="17" cy="-7" r="2.5" fill={c.stroke} />
          </g>
        </svg>
      );

    case 'shield':
      return (
        <svg viewBox="0 0 280 160" className="w-full h-full" fill="none">
          {/* Center Shield with Checkmark */}
          <path
            d="M140 18 L195 40 V85 C195 120 140 145 140 145 C140 145 85 120 85 85 V40 L140 18 Z"
            stroke={c.stroke}
            strokeWidth="2.5"
            fill={c.fill}
            style={{ filter: `drop-shadow(0 0 12px ${c.glow})` }}
          />
          {/* Internal Security Scan Lines */}
          <line x1="110" y1="58" x2="170" y2="58" stroke={c.stroke} strokeWidth="2" strokeOpacity="0.7" strokeLinecap="round" />
          <line x1="110" y1="72" x2="170" y2="72" stroke={c.stroke} strokeWidth="2" strokeOpacity="0.7" strokeLinecap="round" />
          <line x1="110" y1="86" x2="170" y2="86" stroke={c.stroke} strokeWidth="2" strokeOpacity="0.7" strokeLinecap="round" />
          {/* Big Checkmark */}
          <path
            d="M120 102 L134 116 L164 86"
            stroke={c.stroke}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ filter: `drop-shadow(0 0 8px ${c.glow})` }}
          />
        </svg>
      );

    case 'rag-network':
      return (
        <svg viewBox="0 0 280 160" className="w-full h-full" fill="none">
          {/* Query Hub */}
          <circle cx="65" cy="80" r="14" stroke={c.stroke} strokeWidth="2.5" fill={c.fill} style={{ filter: `drop-shadow(0 0 10px ${c.glow})` }} />
          {/* Multi-path splits */}
          <path d="M79 80 Q110 40 140 40" stroke={c.stroke} strokeWidth="2" strokeDasharray="4 4" />
          <path d="M79 80 L140 80" stroke={c.stroke} strokeWidth="2" />
          <path d="M79 80 Q110 120 140 120" stroke={c.stroke} strokeWidth="2" strokeDasharray="4 4" />

          {/* Retrieval Nodes */}
          <rect x="140" y="28" width="40" height="24" rx="6" stroke={c.stroke} strokeWidth="2" fill={c.fill} />
          <rect x="140" y="68" width="40" height="24" rx="6" stroke={c.stroke} strokeWidth="2" fill={c.fill} />
          <rect x="140" y="108" width="40" height="24" rx="6" stroke={c.stroke} strokeWidth="2" fill={c.fill} />

          {/* Merge into Cross-Encoder Re-ranker */}
          <path d="M180 40 Q205 80 220 80" stroke={c.stroke} strokeWidth="2" />
          <path d="M180 80 L220 80" stroke={c.stroke} strokeWidth="2" />
          <path d="M180 120 Q205 80 220 80" stroke={c.stroke} strokeWidth="2" />
          <circle cx="230" cy="80" r="10" stroke={c.stroke} strokeWidth="2.5" fill={c.stroke} style={{ filter: `drop-shadow(0 0 10px ${c.glow})` }} />
        </svg>
      );

    case 'medical-dna':
      return (
        <svg viewBox="0 0 280 160" className="w-full h-full" fill="none">
          {/* Medical Cross */}
          <path
            d="M130 35 H150 V65 H180 V85 H150 V115 H130 V85 H100 V65 H130 Z"
            stroke={c.stroke}
            strokeWidth="2.5"
            fill={c.fill}
            style={{ filter: `drop-shadow(0 0 12px ${c.glow})` }}
          />
          {/* DNA Double Helix Strands */}
          <path d="M60 40 Q100 80 140 40 T220 40" stroke={c.stroke} strokeWidth="2" strokeOpacity="0.4" />
          <path d="M60 110 Q100 70 140 110 T220 110" stroke={c.stroke} strokeWidth="2" strokeOpacity="0.4" />
        </svg>
      );

    case 'cloud-engine':
      return (
        <svg viewBox="0 0 280 160" className="w-full h-full" fill="none">
          {/* Cloud Outline */}
          <path
            d="M95 105 H185 C200 105 212 93 212 78 C212 64 202 53 189 51 C187 36 174 25 158 25 C146 25 135 31 129 41 C125 39 120 38 115 38 C100 38 88 50 88 65 C88 67 88 69 89 71 C80 75 74 84 74 94 C74 106 83 105 95 105 Z"
            stroke={c.stroke}
            strokeWidth="2.5"
            fill={c.fill}
            style={{ filter: `drop-shadow(0 0 12px ${c.glow})` }}
          />
          {/* Connected Database Nodes */}
          <line x1="110" y1="105" x2="110" y2="135" stroke={c.stroke} strokeWidth="2" />
          <line x1="170" y1="105" x2="170" y2="135" stroke={c.stroke} strokeWidth="2" />
          <circle cx="110" cy="138" r="5" fill={c.stroke} />
          <circle cx="170" cy="138" r="5" fill={c.stroke} />
          <line x1="115" y1="138" x2="165" y2="138" stroke={c.stroke} strokeWidth="2" strokeDasharray="4 3" />
        </svg>
      );

    case 'satellite':
      return (
        <svg viewBox="0 0 280 160" className="w-full h-full" fill="none">
          {/* Satellite */}
          <g transform="translate(115, 25) rotate(-20)">
            <rect x="0" y="10" width="30" height="20" rx="3" stroke={c.stroke} strokeWidth="2" fill={c.fill} />
            <line x1="-25" y1="20" x2="0" y2="20" stroke={c.stroke} strokeWidth="2" />
            <line x1="30" y1="20" x2="55" y2="20" stroke={c.stroke} strokeWidth="2" />
            <rect x="-45" y="12" width="20" height="16" stroke={c.stroke} strokeWidth="1.5" />
            <rect x="55" y="12" width="20" height="16" stroke={c.stroke} strokeWidth="1.5" />
          </g>
          {/* Waves beamed to earth field */}
          <path d="M120 70 Q140 85 160 70" stroke={c.stroke} strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M105 90 Q140 110 175 90" stroke={c.stroke} strokeWidth="2" strokeDasharray="4 4" />
          {/* Crop Field Lines */}
          <line x1="70" y1="135" x2="210" y2="135" stroke={c.stroke} strokeWidth="2" />
          <line x1="90" y1="145" x2="190" y2="145" stroke={c.stroke} strokeWidth="1.5" />
        </svg>
      );

    case 'voice-sound':
      return (
        <svg viewBox="0 0 280 160" className="w-full h-full" fill="none">
          {/* Center Mic */}
          <rect x="128" y="45" width="24" height="42" rx="12" stroke={c.stroke} strokeWidth="2.5" fill={c.fill} style={{ filter: `drop-shadow(0 0 10px ${c.glow})` }} />
          <path d="M116 68 C116 88 164 88 164 68" stroke={c.stroke} strokeWidth="2" strokeLinecap="round" />
          <line x1="140" y1="94" x2="140" y2="114" stroke={c.stroke} strokeWidth="2.5" />
          <line x1="126" y1="114" x2="154" y2="114" stroke={c.stroke} strokeWidth="2.5" strokeLinecap="round" />
          {/* Waveforms */}
          <path d="M96 52 C88 64 88 78 96 90" stroke={c.stroke} strokeWidth="2" strokeLinecap="round" />
          <path d="M82 42 C70 60 70 82 82 100" stroke={c.stroke} strokeWidth="2" strokeOpacity="0.6" strokeLinecap="round" />
          <path d="M184 52 C192 64 192 78 184 90" stroke={c.stroke} strokeWidth="2" strokeLinecap="round" />
          <path d="M198 42 C210 60 210 82 198 100" stroke={c.stroke} strokeWidth="2" strokeOpacity="0.6" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 280 160" className="w-full h-full" fill="none">
          <rect x="70" y="30" width="140" height="90" rx="14" stroke={c.stroke} strokeWidth="2" fill={c.fill} />
          <circle cx="140" cy="75" r="22" stroke={c.stroke} strokeWidth="2" />
        </svg>
      );
  }
};
