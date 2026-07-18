import React from 'react';

interface LogoProps {
  className?: string;
  iconSize?: number;
  showText?: boolean;
  darkMode?: boolean;
}

export default function Logo({ className = '', iconSize = 40, showText = true, darkMode = false }: LogoProps) {
  // Compute positions dynamically if needed or use standard SVG viewBox scaling
  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* High-fidelity 3D SVG Logo Mark */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transform hover:scale-105 transition-transform duration-300 drop-shadow-lg"
      >
        <defs>
          {/* Radial glow for the logo background */}
          <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
          </radialGradient>

          {/* Glowing Filter */}
          <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          {/* Bevel gradient for left pillar of 'N' */}
          <linearGradient id="leftPillarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="40%" stopColor="#2563eb" />
            <stop offset="80%" stopColor="#111827" />
            <stop offset="100%" stopColor="#4b5563" />
          </linearGradient>

          {/* Intense neon gradient for the center diagonal blade of 'N' */}
          <linearGradient id="diagonalBladeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="30%" stopColor="#0ea5e9" />
            <stop offset="70%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>

          {/* Right pillar of 'N' with metallic steel-blue gradient */}
          <linearGradient id="rightPillarGrad" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="30%" stopColor="#94a3b8" />
            <stop offset="70%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          {/* Orbit Ring Gradient */}
          <linearGradient id="orbitRingGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="40%" stopColor="#3b82f6" />
            <stop offset="85%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>

          {/* Satellite Node Radial Gradient */}
          <radialGradient id="satelliteGrad" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#e0f2fe" />
            <stop offset="85%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#0284c7" />
          </radialGradient>
        </defs>

        {/* Ambient background glow inside the icon boundary */}
        <circle cx="60" cy="60" r="48" fill="url(#bgGlow)" />

        {/* 1. Orbit Ring - Glowing Circle angled exactly as shown in the picture */}
        <circle
          cx="60"
          cy="60"
          r="46"
          stroke="url(#orbitRingGrad)"
          strokeWidth="2.8"
          strokeLinecap="round"
          className="animate-pulse"
          style={{ animationDuration: '4s' }}
        />

        {/* 2. Left Pillar of 'N' (Curved & Angled Metallic Shape) */}
        <path
          d="M44 32 C44 32 38 42 38 48 V85 L44 79 V32 Z"
          fill="url(#leftPillarGrad)"
        />

        {/* 3. Right Pillar of 'N' (Metallic Silver/Slate Bevel) */}
        <path
          d="M76 32 V79 L70 85 V44 C70 44 76 35 76 32 Z"
          fill="url(#rightPillarGrad)"
        />

        {/* 4. Center Diagonal Blade (Focal point - Neon Blue Sword shape slicing through) */}
        <path
          d="M38 31 L71 78 C71 78 72 79 73 78 L76 75 L43 28 C43 28 40 28 38 31 Z"
          fill="url(#diagonalBladeGrad)"
          filter="url(#neonGlow)"
        />

        {/* Highlight overlap details to give genuine 3D feel */}
        <path
          d="M38 31 L44 32 L44 50 L38 44 Z"
          fill="#38bdf8"
          opacity="0.4"
        />

        {/* 5. Glowing Satellite/Orbital Node on the top-right of the ring */}
        <circle
          cx="92.5"
          cy="27.5"
          r="5"
          fill="url(#satelliteGrad)"
          filter="url(#neonGlow)"
        />
        {/* Bright white core of the satellite */}
        <circle
          cx="92.5"
          cy="27.5"
          r="2.5"
          fill="#ffffff"
        />
      </svg>

      {/* Brand Text */}
      {showText && (
        <div className="flex flex-col text-left leading-none">
          <div className="flex items-baseline gap-1">
            <span className={`font-display font-black text-xl tracking-wider ${
              darkMode ? 'text-slate-300' : 'text-slate-800'
            }`}>
              NEXUS
            </span>
            <span className="font-display font-black text-xl tracking-wider text-[#2563eb]">
              DEV
            </span>
          </div>
          <p className={`text-[8.5px] font-bold tracking-[0.25em] uppercase mt-1 ${
            darkMode ? 'text-slate-500' : 'text-slate-400'
          }`}>
            Smart Solutions
          </p>
        </div>
      )}
    </div>
  );
}
