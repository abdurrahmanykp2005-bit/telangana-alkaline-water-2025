"use client";

import { motion } from "framer-motion";

export default function WaterJar() {
  return (
    <div className="relative w-64 h-80 md:w-80 md:h-96 lg:w-96 lg:h-[480px] jar-float">
      {/* Glow halo behind jar */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full bg-aqua-500/20 blur-[60px] animate-pulse" />
      </div>

      {/* Main Jar SVG */}
      <svg
        viewBox="0 0 200 300"
        className="w-full h-full relative z-10 drop-shadow-[0_0_40px_rgba(0,212,255,0.5)]"
        aria-label="20L Telangana Alkaline Water Jar"
      >
        <defs>
          {/* Water fill gradient */}
          <linearGradient id="waterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0099CC" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#00D4FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#006699" stopOpacity="0.9" />
          </linearGradient>

          {/* Jar body gradient */}
          <linearGradient id="jarGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(0,100,180,0.4)" />
            <stop offset="25%" stopColor="rgba(200,240,255,0.5)" />
            <stop offset="60%" stopColor="rgba(100,200,255,0.3)" />
            <stop offset="100%" stopColor="rgba(0,80,160,0.45)" />
          </linearGradient>

          {/* Neck gradient */}
          <linearGradient id="neckGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(0,80,140,0.5)" />
            <stop offset="50%" stopColor="rgba(180,230,255,0.6)" />
            <stop offset="100%" stopColor="rgba(0,80,140,0.5)" />
          </linearGradient>

          {/* Label gradient */}
          <linearGradient id="labelGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#001F40" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#003366" stopOpacity="0.95" />
          </linearGradient>

          {/* Cap gradient */}
          <linearGradient id="capGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="100%" stopColor="#0099BB" />
          </linearGradient>

          {/* Shimmer animation */}
          <linearGradient id="shimmerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.35)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            <animateTransform
              attributeName="gradientTransform"
              type="translate"
              from="-1 0"
              to="2 0"
              dur="3s"
              repeatCount="indefinite"
            />
          </linearGradient>

          {/* Water wave clip */}
          <clipPath id="jarClip">
            <path d="M35,240 Q20,245 18,260 Q16,280 20,290 Q25,300 100,300 Q175,300 180,290 Q184,280 182,260 Q180,245 165,240 Q145,235 130,120 Q125,60 100,50 Q75,60 70,120 Q55,235 35,240 Z" />
          </clipPath>

          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* === JAR BODY === */}
        {/* Back wall of jar (slightly darker) */}
        <path
          d="M38,238 Q22,243 20,258 Q17,278 21,288 Q26,298 100,298 Q174,298 179,288 Q183,278 180,258 Q178,243 162,238 Q142,233 128,118 Q123,58 100,48 Q77,58 72,118 Q58,233 38,238 Z"
          fill="rgba(0,60,120,0.3)"
          stroke="rgba(0,180,255,0.3)"
          strokeWidth="1"
        />

        {/* Water fill */}
        <rect
          x="18"
          y="130"
          width="164"
          height="170"
          fill="url(#waterGrad)"
          clipPath="url(#jarClip)"
          opacity="0.9"
        />

        {/* Water surface wave */}
        <g clipPath="url(#jarClip)">
          <path
            d="M18,130 Q40,124 62,130 Q84,136 106,130 Q128,124 150,130 Q162,133 182,130 L182,145 L18,145 Z"
            fill="rgba(140,220,255,0.6)"
          >
            <animateTransform
              attributeName="transform"
              type="translate"
              values="-20,0; 0,0; -20,0"
              dur="4s"
              repeatCount="indefinite"
            />
          </path>
          <path
            d="M18,130 Q40,136 62,130 Q84,124 106,130 Q128,136 150,130 Q162,127 182,130 L182,140 L18,140 Z"
            fill="rgba(180,240,255,0.3)"
          >
            <animateTransform
              attributeName="transform"
              type="translate"
              values="15,0; -15,0; 15,0"
              dur="5s"
              repeatCount="indefinite"
            />
          </path>

          {/* Caustic light patterns inside water */}
          {[
            { cx: 70, cy: 180, rx: 15, ry: 6 },
            { cx: 120, cy: 210, rx: 12, ry: 4 },
            { cx: 90, cy: 250, rx: 18, ry: 5 },
            { cx: 140, cy: 165, rx: 10, ry: 4 },
          ].map((c, i) => (
            <ellipse
              key={i}
              cx={c.cx}
              cy={c.cy}
              rx={c.rx}
              ry={c.ry}
              fill="rgba(200,240,255,0.15)"
              transform={`rotate(${i * 15} ${c.cx} ${c.cy})`}
            >
              <animate
                attributeName="opacity"
                values="0.1;0.3;0.1"
                dur={`${2 + i * 0.5}s`}
                repeatCount="indefinite"
              />
            </ellipse>
          ))}
        </g>

        {/* Jar outline */}
        <path
          d="M38,238 Q22,243 20,258 Q17,278 21,288 Q26,298 100,298 Q174,298 179,288 Q183,278 180,258 Q178,243 162,238 Q142,233 128,118 Q123,58 100,48 Q77,58 72,118 Q58,233 38,238 Z"
          fill="url(#jarGrad)"
          stroke="rgba(100,200,255,0.5)"
          strokeWidth="1.5"
        />

        {/* Shimmer/highlight on jar */}
        <path
          d="M38,238 Q22,243 20,258 Q17,278 21,288 Q26,298 100,298 Q174,298 179,288 Q183,278 180,258 Q178,243 162,238 Q142,233 128,118 Q123,58 100,48 Q77,58 72,118 Q58,233 38,238 Z"
          fill="url(#shimmerGrad)"
        />

        {/* Left edge highlight */}
        <path
          d="M72,118 Q60,200 38,238"
          stroke="rgba(200,240,255,0.6)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />

        {/* === LABEL === */}
        <rect
          x="35"
          y="148"
          width="130"
          height="75"
          rx="6"
          ry="6"
          fill="url(#labelGrad)"
          opacity="0.95"
        />
        {/* Label border */}
        <rect
          x="35"
          y="148"
          width="130"
          height="75"
          rx="6"
          ry="6"
          fill="none"
          stroke="rgba(0,212,255,0.4)"
          strokeWidth="1"
        />
        {/* Label aqua top accent */}
        <rect x="35" y="148" width="130" height="4" rx="2" fill="#00D4FF" opacity="0.8" />
        {/* Label aqua bottom accent */}
        <rect x="35" y="219" width="130" height="4" rx="2" fill="#00D4FF" opacity="0.5" />

        {/* Brand text */}
        <text x="100" y="168" textAnchor="middle" fontSize="7.5" fontFamily="Georgia, serif" fontWeight="bold" fill="#00D4FF" letterSpacing="1">
          TELANGANA
        </text>
        <text x="100" y="180" textAnchor="middle" fontSize="10" fontFamily="Georgia, serif" fontWeight="bold" fill="white" letterSpacing="0.5">
          Alkaline Water
        </text>
        <line x1="45" y1="185" x2="155" y2="185" stroke="rgba(0,212,255,0.4)" strokeWidth="0.5" />
        <text x="100" y="197" textAnchor="middle" fontSize="6" fontFamily="Arial, sans-serif" fill="rgba(200,240,255,0.8)" letterSpacing="2">
          PREMIUM QUALITY
        </text>
        <text x="100" y="210" textAnchor="middle" fontSize="13" fontFamily="Arial, sans-serif" fontWeight="bold" fill="white">
          20 Litres
        </text>
        <text x="100" y="220" textAnchor="middle" fontSize="5.5" fontFamily="Arial, sans-serif" fill="rgba(0,212,255,0.7)" letterSpacing="1.5">
          ZAHEERABAD • TELANGANA
        </text>

        {/* === NECK === */}
        <rect x="78" y="30" width="44" height="20" rx="4" fill="url(#neckGrad)" stroke="rgba(100,200,255,0.4)" strokeWidth="1" />
        <rect x="75" y="45" width="50" height="6" rx="3" fill="rgba(0,180,255,0.3)" />

        {/* === CAP === */}
        <rect x="76" y="14" width="48" height="18" rx="5" fill="url(#capGrad)" />
        <rect x="76" y="14" width="48" height="18" rx="5" fill="none" stroke="rgba(0,220,255,0.6)" strokeWidth="1.5" />
        <rect x="82" y="17" width="36" height="12" rx="3" fill="rgba(255,255,255,0.25)" />
        {/* Cap lines */}
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            key={i}
            x1={82 + i * 8}
            y1="17"
            x2={82 + i * 8}
            y2="29"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="0.5"
          />
        ))}

        {/* === HANDLE === */}
        <path
          d="M162,165 Q195,165 195,195 Q195,225 162,225"
          stroke="rgba(0,180,255,0.5)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M162,165 Q195,165 195,195 Q195,225 162,225"
          stroke="rgba(200,240,255,0.3)"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />

        {/* === BUBBLES === */}
        {[
          { cx: 75, cy: 250, r: 5, cls: "bubble-1" },
          { cx: 110, cy: 220, r: 3.5, cls: "bubble-2" },
          { cx: 130, cy: 265, r: 4, cls: "bubble-3" },
          { cx: 88, cy: 190, r: 3, cls: "bubble-4" },
          { cx: 115, cy: 175, r: 5.5, cls: "bubble-5" },
        ].map((b, i) => (
          <g key={i} className={b.cls}>
            <circle
              cx={b.cx}
              cy={b.cy}
              r={b.r}
              fill="rgba(200,240,255,0.15)"
              stroke="rgba(180,230,255,0.6)"
              strokeWidth="0.8"
            />
            <circle
              cx={b.cx - b.r * 0.3}
              cy={b.cy - b.r * 0.3}
              r={b.r * 0.25}
              fill="rgba(255,255,255,0.5)"
            />
          </g>
        ))}

        {/* === WATER DROPLETS ON EXTERIOR === */}
        {[
          { cx: 42, cy: 200 },
          { cx: 158, cy: 230 },
          { cx: 55, cy: 260 },
          { cx: 148, cy: 270 },
        ].map((d, i) => (
          <g key={i} className={`droplet-${(i % 3) + 1}`}>
            <ellipse
              cx={d.cx}
              cy={d.cy}
              rx="2.5"
              ry="4"
              fill="rgba(100,200,255,0.5)"
              stroke="rgba(200,240,255,0.4)"
              strokeWidth="0.5"
            />
          </g>
        ))}
      </svg>

      {/* External glow rings */}
      <div className="absolute -inset-6 rounded-full border border-aqua-500/10 animate-[water-ripple_4s_ease-in-out_infinite]" />
      <div className="absolute -inset-12 rounded-full border border-aqua-500/5 animate-[water-ripple_4s_ease-in-out_1.5s_infinite]" />
    </div>
  );
}
