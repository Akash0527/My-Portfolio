// Decorative SVG doodles for AI theme
export function AIBrainDoodle() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
      <circle cx="100" cy="100" r="60" stroke="url(#gradient1)" strokeWidth="3" strokeDasharray="5,5" className="animate-spin-slow" style={{ animationDuration: '20s' }} />
      <circle cx="100" cy="100" r="45" stroke="#10b981" strokeWidth="2" opacity="0.5" />
      <path d="M100 55 L100 145 M55 100 L145 100" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
      <circle cx="100" cy="55" r="8" fill="#10b981" className="animate-pulse" />
      <circle cx="100" cy="145" r="8" fill="#8b5cf6" className="animate-pulse" />
      <circle cx="55" cy="100" r="8" fill="#3b82f6" className="animate-pulse" />
      <circle cx="145" cy="100" r="8" fill="#ec4899" className="animate-pulse" />
      <circle cx="75" cy="75" r="6" fill="#10b981" opacity="0.7" />
      <circle cx="125" cy="75" r="6" fill="#8b5cf6" opacity="0.7" />
      <circle cx="75" cy="125" r="6" fill="#3b82f6" opacity="0.7" />
      <circle cx="125" cy="125" r="6" fill="#ec4899" opacity="0.7" />
      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="50%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CodeDoodle() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
      <path d="M60 70 L40 100 L60 130" stroke="#10b981" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse" />
      <path d="M140 70 L160 100 L140 130" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse" />
      <line x1="90" y1="60" x2="110" y2="140" stroke="#8b5cf6" strokeWidth="4" strokeLinecap="round" />
      <circle cx="100" cy="100" r="70" stroke="url(#gradient2)" strokeWidth="2" strokeDasharray="10,5" opacity="0.3" />
      <defs>
        <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function NeuralNetworkDoodle() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
      {/* Connections */}
      <line x1="40" y1="60" x2="100" y2="100" stroke="#8b5cf6" strokeWidth="1" opacity="0.4" />
      <line x1="40" y1="100" x2="100" y2="100" stroke="#10b981" strokeWidth="1" opacity="0.4" />
      <line x1="40" y1="140" x2="100" y2="100" stroke="#3b82f6" strokeWidth="1" opacity="0.4" />
      <line x1="100" y1="100" x2="160" y2="80" stroke="#ec4899" strokeWidth="1" opacity="0.4" />
      <line x1="100" y1="100" x2="160" y2="120" stroke="#10b981" strokeWidth="1" opacity="0.4" />
      
      {/* Nodes */}
      <circle cx="40" cy="60" r="10" fill="#8b5cf6" className="animate-pulse" style={{ animationDelay: '0s' }} />
      <circle cx="40" cy="100" r="10" fill="#10b981" className="animate-pulse" style={{ animationDelay: '0.2s' }} />
      <circle cx="40" cy="140" r="10" fill="#3b82f6" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
      <circle cx="100" cy="100" r="12" fill="#ec4899" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
      <circle cx="160" cy="80" r="10" fill="#8b5cf6" className="animate-pulse" style={{ animationDelay: '0.8s' }} />
      <circle cx="160" cy="120" r="10" fill="#10b981" className="animate-pulse" style={{ animationDelay: '1s' }} />
    </svg>
  );
}

export function RobotDoodle() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
      {/* Head */}
      <rect x="70" y="50" width="60" height="50" rx="10" stroke="#10b981" strokeWidth="3" fill="rgba(16, 185, 129, 0.1)" />
      {/* Eyes */}
      <circle cx="85" cy="70" r="6" fill="#10b981" className="animate-pulse" />
      <circle cx="115" cy="70" r="6" fill="#10b981" className="animate-pulse" />
      {/* Antenna */}
      <line x1="100" y1="50" x2="100" y2="30" stroke="#8b5cf6" strokeWidth="2" />
      <circle cx="100" cy="30" r="5" fill="#8b5cf6" className="animate-bounce" />
      {/* Body */}
      <rect x="75" y="100" width="50" height="60" rx="5" stroke="#3b82f6" strokeWidth="3" fill="rgba(59, 130, 246, 0.1)" />
      {/* Arms */}
      <line x1="75" y1="120" x2="50" y2="110" stroke="#ec4899" strokeWidth="3" strokeLinecap="round" />
      <line x1="125" y1="120" x2="150" y2="110" stroke="#ec4899" strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="110" r="5" fill="#ec4899" />
      <circle cx="150" cy="110" r="5" fill="#ec4899" />
    </svg>
  );
}

export function DataDoodle() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
      <rect x="40" y="120" width="15" height="40" fill="#10b981" opacity="0.7" className="animate-pulse" style={{ animationDelay: '0s' }} />
      <rect x="65" y="90" width="15" height="70" fill="#8b5cf6" opacity="0.7" className="animate-pulse" style={{ animationDelay: '0.2s' }} />
      <rect x="90" y="70" width="15" height="90" fill="#3b82f6" opacity="0.7" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
      <rect x="115" y="100" width="15" height="60" fill="#ec4899" opacity="0.7" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
      <rect x="140" y="80" width="15" height="80" fill="#10b981" opacity="0.7" className="animate-pulse" style={{ animationDelay: '0.8s' }} />
      <polyline points="47,120 72,90 97,70 122,100 147,80" stroke="#fbbf24" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CloudDoodle() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
      <ellipse cx="100" cy="100" rx="50" ry="30" fill="rgba(139, 92, 246, 0.2)" stroke="#8b5cf6" strokeWidth="2" />
      <ellipse cx="75" cy="95" rx="35" ry="25" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="2" />
      <ellipse cx="125" cy="95" rx="35" ry="25" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="2" />
      <line x1="100" y1="130" x2="100" y2="150" stroke="#ec4899" strokeWidth="2" />
      <line x1="80" y1="150" x2="120" y2="150" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
