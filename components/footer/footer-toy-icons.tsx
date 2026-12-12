export function ChatGptIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 3.2c1.8 0 3.3 1 4 2.5a4.2 4.2 0 0 1 3.5 6.1 4.2 4.2 0 0 1-1.9 5.5 4.2 4.2 0 0 1-5.6 3.5 4.2 4.2 0 0 1-5.6-3.5 4.2 4.2 0 0 1-1.9-5.5A4.2 4.2 0 0 1 8 5.7c.7-1.5 2.2-2.5 4-2.5Z" />
      <path d="M12 7.4v4.6l4 2.3" />
      <path d="M12 12l-4 2.3" />
      <path d="M8.5 9.7 12 12l3.5-2.3" />
    </svg>
  )
}

export function GeminiIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <defs>
        <linearGradient id="footer-gemini-grad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93d5ff" />
          <stop offset="55%" stopColor="#e4f2ff" />
          <stop offset="100%" stopColor="#fcfaf6" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.5C12.8 7.9 16.1 11.2 21.5 12 16.1 12.8 12.8 16.1 12 21.5 11.2 16.1 7.9 12.8 2.5 12 7.9 11.2 11.2 7.9 12 2.5Z"
        fill="url(#footer-gemini-grad)"
      />
    </svg>
  )
}

export function PiIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 8.5C6.2 6.8 8 6.5 10.5 6.5H19" />
      <path d="M9.5 6.8 8.3 18" />
      <path d="M15.2 6.8v9.1c0 1.4.8 2.1 2.1 2.1.7 0 1.3-.3 1.7-.8" />
    </svg>
  )
}

export function VercelIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 4.5 21 19.5H3L12 4.5Z" />
    </svg>
  )
}

export function NextJsIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9 15.5V8.5l7.8 9.7" />
      <path d="M15 8.5v4.2" />
    </svg>
  )
}

export function GitBranchIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="7.5" cy="6.5" r="2.2" />
      <circle cx="7.5" cy="17.5" r="2.2" />
      <circle cx="16.5" cy="8.5" r="2.2" />
      <path d="M7.5 8.7v6.6" />
      <path d="M16.5 10.7c0 3.3-2.8 4.6-9 4.6" />
    </svg>
  )
}

export function ClaudeClawdMascot({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={className}>
      <defs>
        <linearGradient id="footer-claude-grad" x1="8" y1="6" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ee9577" />
          <stop offset="55%" stopColor="#d97757" />
          <stop offset="100%" stopColor="#a64d32" />
        </linearGradient>
      </defs>
      {/* 4 stubby legs */}
      <rect x="8.5" y="24.5" width="3.5" height="6" rx="1.4" fill="#a64d32" />
      <rect x="13.5" y="24.5" width="3.5" height="6" rx="1.4" fill="#a64d32" />
      <rect x="19" y="24.5" width="3.5" height="6" rx="1.4" fill="#a64d32" />
      <rect x="24" y="24.5" width="3.5" height="6" rx="1.4" fill="#a64d32" />
      {/* Side arms */}
      <rect x="3" y="13.5" width="5" height="6" rx="2" fill="#c35f40" />
      <rect x="28" y="13.5" width="5" height="6" rx="2" fill="#c35f40" />
      {/* Chunky pixel-sculpted head/body */}
      <rect x="6.5" y="7" width="23" height="19" rx="4.5" fill="url(#footer-claude-grad)" />
      <rect x="8.5" y="8" width="19" height="2.2" rx="1.1" fill="#f7b69f" opacity="0.55" />
      {/* Eyes */}
      <rect x="11.5" y="13.2" width="2.8" height="4.4" rx="1" fill="#25201e" />
      <rect x="21.7" y="13.2" width="2.8" height="4.4" rx="1" fill="#25201e" />
      <circle cx="12.5" cy="14.4" r="0.6" fill="#fcfaf6" opacity="0.7" />
      <circle cx="22.7" cy="14.4" r="0.6" fill="#fcfaf6" opacity="0.7" />
    </svg>
  )
}

export function DeepSeekWhaleMascot({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={className}>
      <defs>
        <linearGradient id="footer-deepseek-grad" x1="6" y1="8" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7894ff" />
          <stop offset="55%" stopColor="#4d6bfe" />
          <stop offset="100%" stopColor="#2b42b5" />
        </linearGradient>
      </defs>
      {/* Water spout */}
      <path d="M16.5 9.5c-.2-2.6-1.8-4.2-3.5-4.3" stroke="#9eb6ff" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M17.5 9.5c.3-2.9 2-4.6 3.9-4.5" stroke="#9eb6ff" strokeWidth="1.9" strokeLinecap="round" />
      {/* Body + upturned tail */}
      <path
        d="M5 20.5c0-6 4.7-10.2 11.4-10.2 4.8 0 8.2 2.4 9.6 6.2 1.8.2 3.3-1 3.7-2.8.5-2.1 2.7-2.6 3.7-1.1.8 1.2.4 3.4-1 4.6 1 1.4.8 3.3-.6 4.1-1.3.7-2.9.2-3.7-1-1.6 5.2-6 8.2-12.1 8.2C9.4 28.5 5 25.1 5 20.5Z"
        fill="url(#footer-deepseek-grad)"
      />
      {/* Belly */}
      <path
        d="M7.5 23.2c2.2 2.4 5.7 3.7 9.6 3.6 3.2-.1 5.9-1.2 7.5-3.1-2.5.9-5.8 1.1-9.3.8-3-.3-5.8-.9-7.8-1.3Z"
        fill="#dbe5ff"
      />
      {/* Eye + smile */}
      <circle cx="11.2" cy="18.2" r="1.9" fill="#182147" />
      <circle cx="10.6" cy="17.6" r="0.65" fill="#fcfaf6" />
      <path d="M8.5 21.8c1.7.9 3.6.9 5.2.1" stroke="#182147" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export function RustFerrisMascot({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={className}>
      <defs>
        <linearGradient id="footer-ferris-grad" x1="8" y1="8" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f77b54" />
          <stop offset="55%" stopColor="#e4572e" />
          <stop offset="100%" stopColor="#a83414" />
        </linearGradient>
      </defs>
      {/* Left & right raised pincers */}
      <path d="M9.5 14.5C6.5 13 5 10 6.5 7.5c1.5.5 2.4 1.6 2.5 3.1 1.4-.6 2.7-.2 3.4.9-.8 1.4-1.7 2.4-2.9 3Z" fill="#d94a22" />
      <path d="M26.5 14.5c3-1.5 4.5-4.5 3-7-1.5.5-2.4 1.6-2.5 3.1-1.4-.6-2.7-.2-3.4.9.8 1.4 1.7 2.4 2.9 3Z" fill="#d94a22" />
      {/* Legs */}
      <path d="M9 24.5 5.5 28M12 26 9.5 30M24 26l2.5 4M27 24.5l3.5 3.5" stroke="#a83414" strokeWidth="2.4" strokeLinecap="round" />
      {/* Scalloped crab shell body */}
      <path
        d="M18 9c5.6 0 10.2 3.8 10.6 8.8.4 5-4 8.7-10.6 8.7S7 22.8 7.4 17.8C7.8 12.8 12.4 9 18 9Z"
        fill="url(#footer-ferris-grad)"
      />
      <ellipse cx="18" cy="12" rx="6.5" ry="1.8" fill="#faa387" opacity="0.45" />
      {/* Cute glossy eyes */}
      <circle cx="14.2" cy="17.2" r="2.2" fill="#231917" />
      <circle cx="21.8" cy="17.2" r="2.2" fill="#231917" />
      <circle cx="13.6" cy="16.5" r="0.8" fill="#fcfaf6" />
      <circle cx="21.2" cy="16.5" r="0.8" fill="#fcfaf6" />
      {/* Cheerful smile */}
      <path d="M15.4 21.3c1.5 1.1 3.7 1.1 5.2 0" stroke="#231917" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function HuggingFaceMascot({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={className}>
      <defs>
        <linearGradient id="footer-hf-grad" x1="8" y1="5" x2="28" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffea75" />
          <stop offset="58%" stopColor="#ffd21e" />
          <stop offset="100%" stopColor="#d69c00" />
        </linearGradient>
      </defs>
      {/* Head */}
      <circle cx="18" cy="16.5" r="11" fill="url(#footer-hf-grad)" />
      <ellipse cx="18" cy="9.2" rx="6.5" ry="2.2" fill="#fff5b8" opacity="0.6" />
      {/* Happy closed eyes */}
      <path d="M12.2 14.5c.8-1.4 2.2-1.4 3 0" stroke="#302400" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20.8 14.5c.8-1.4 2.2-1.4 3 0" stroke="#302400" strokeWidth="1.8" strokeLinecap="round" />
      {/* Rosy cheeks */}
      <circle cx="11.2" cy="17.8" r="1.9" fill="#ff8b6b" opacity="0.65" />
      <circle cx="24.8" cy="17.8" r="1.9" fill="#ff8b6b" opacity="0.65" />
      {/* Smile */}
      <path d="M14.2 19.2c1.2 2.4 6.4 2.4 7.6 0Z" fill="#7c2d12" />
      {/* Hugging hands */}
      <rect x="6.5" y="21.5" width="8" height="7" rx="3.5" fill="#ffd21e" stroke="#c48c00" strokeWidth="1.2" />
      <rect x="21.5" y="21.5" width="8" height="7" rx="3.5" fill="#ffd21e" stroke="#c48c00" strokeWidth="1.2" />
      <path d="M10.5 22.8v2.2M25.5 22.8v2.2" stroke="#c48c00" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

export function PostgresSlonikMascot({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={className}>
      <defs>
        <linearGradient id="footer-pg-grad" x1="7" y1="6" x2="29" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#558ab5" />
          <stop offset="55%" stopColor="#336791" />
          <stop offset="100%" stopColor="#204564" />
        </linearGradient>
      </defs>
      {/* Big elephant ears */}
      <ellipse cx="9.2" cy="16.2" rx="4.8" ry="7.2" fill="#2b587c" />
      <ellipse cx="26.8" cy="16.2" rx="4.8" ry="7.2" fill="#2b587c" />
      <ellipse cx="9.2" cy="16.5" rx="2.6" ry="4.4" fill="#6d9ec7" opacity="0.55" />
      <ellipse cx="26.8" cy="16.5" rx="2.6" ry="4.4" fill="#6d9ec7" opacity="0.55" />
      {/* Head */}
      <circle cx="18" cy="15.5" r="8.2" fill="url(#footer-pg-grad)" />
      {/* Eyes */}
      <circle cx="14.5" cy="14.5" r="1.4" fill="#112130" />
      <circle cx="21.5" cy="14.5" r="1.4" fill="#112130" />
      <circle cx="14.1" cy="14" r="0.5" fill="#fcfaf6" />
      <circle cx="21.1" cy="14" r="0.5" fill="#fcfaf6" />
      {/* Tusks */}
      <path d="M13 19.5c-1.1 1.6-1.2 3.3-.2 4.3" stroke="#f8f4ee" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M23 19.5c1.1 1.6 1.2 3.3.2 4.3" stroke="#f8f4ee" strokeWidth="2.1" strokeLinecap="round" />
      {/* Curved trunk */}
      <path
        d="M18 16.5c0 4.8.2 8 1.8 9.8 1.2 1.3 3.2 1.2 4.1-.1"
        stroke="#336791"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M18 16.5c0 4.8.2 8 1.8 9.8 1.2 1.3 3.2 1.2 4.1-.1"
        stroke="#558ab5"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function PythonMascot({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={className}>
      <defs>
        <linearGradient id="footer-py-blue" x1="8" y1="5" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5794c7" />
          <stop offset="60%" stopColor="#3776ab" />
          <stop offset="100%" stopColor="#235078" />
        </linearGradient>
        <linearGradient id="footer-py-gold" x1="14" y1="14" x2="28" y2="31" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffe680" />
          <stop offset="60%" stopColor="#ffd343" />
          <stop offset="100%" stopColor="#d49e0f" />
        </linearGradient>
      </defs>
      {/* Blue python */}
      <path
        d="M17.8 5.5c-5.2 0-4.9 2.3-4.9 2.3v2.4h5v.7H11c-2.9 0-5.4 1.7-5.4 5.1 0 3.4 2.2 5 4.8 5h2.2v-2.4c0-2.1 1.8-3.9 3.9-3.9h5.4c1.9 0 3.4-1.5 3.4-3.4V8.9c0-1.9-1.6-3.4-3.5-3.4h-4Z"
        fill="url(#footer-py-blue)"
      />
      <circle cx="15" cy="8.2" r="1.05" fill="#fcfaf6" />
      {/* Gold python */}
      <path
        d="M18.2 30.5c5.2 0 4.9-2.3 4.9-2.3v-2.4h-5v-.7H25c2.9 0 5.4-1.7 5.4-5.1 0-3.4-2.2-5-4.8-5h-2.2v2.4c0 2.1-1.8 3.9-3.9 3.9h-5.4c-1.9 0-3.4 1.5-3.4 3.4v2.4c0 1.9 1.6 3.4 3.5 3.4h4Z"
        fill="url(#footer-py-gold)"
      />
      <circle cx="21" cy="27.8" r="1.05" fill="#231f0f" />
    </svg>
  )
}
