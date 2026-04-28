export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="w-12 h-12 relative">
        {/* Neon Diamond Shape */}
        <svg viewBox="0 0 50 50" className="w-full h-full drop-shadow-lg">
          <defs>
            <linearGradient id="neonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff006e" stopOpacity="1" />
              <stop offset="50%" stopColor="#aa00ff" stopOpacity="1" />
              <stop offset="100%" stopColor="#00ff88" stopOpacity="1" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <polygon points="25,5 45,25 25,45 5,25" fill="none" stroke="url(#neonGrad)" strokeWidth="2" filter="url(#glow)" />
          <circle cx="25" cy="25" r="8" fill="none" stroke="url(#neonGrad)" strokeWidth="1.5" filter="url(#glow)" />
        </svg>
      </div>
      <div className="text-2xl font-black">
        <span className="text-neon-pink drop-shadow-lg">AR</span>
      </div>
    </div>
  );
}
