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
        <clipPath id="footer-gemini-star-clip">
          <path d="M12 2.5C12.8 7.9 16.1 11.2 21.5 12 16.1 12.8 12.8 16.1 12 21.5 11.2 16.1 7.9 12.8 2.5 12 7.9 11.2 11.2 7.9 12 2.5Z" />
        </clipPath>
        <radialGradient
          id="footer-gemini-red"
          cx="12"
          cy="3.5"
          r="11"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#EA4335" />
          <stop offset="100%" stopColor="#EA4335" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id="footer-gemini-yellow"
          cx="3.5"
          cy="12"
          r="11"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FBBC04" />
          <stop offset="100%" stopColor="#FBBC04" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id="footer-gemini-green"
          cx="12"
          cy="20.5"
          r="11"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#34A853" />
          <stop offset="100%" stopColor="#34A853" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g clipPath="url(#footer-gemini-star-clip)">
        <rect width="24" height="24" fill="#4285F4" />
        <rect width="24" height="24" fill="url(#footer-gemini-red)" />
        <rect width="24" height="24" fill="url(#footer-gemini-yellow)" />
        <rect width="24" height="24" fill="url(#footer-gemini-green)" />
      </g>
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
          <stop offset="0%" stopColor="#EA9273" />
          <stop offset="55%" stopColor="#D97757" />
          <stop offset="100%" stopColor="#B55638" />
        </linearGradient>
      </defs>
      {/* 4 stubby legs */}
      <rect x="8.5" y="24.5" width="3.5" height="6" rx="1.4" fill="#B55638" />
      <rect x="13.5" y="24.5" width="3.5" height="6" rx="1.4" fill="#B55638" />
      <rect x="19" y="24.5" width="3.5" height="6" rx="1.4" fill="#B55638" />
      <rect x="24" y="24.5" width="3.5" height="6" rx="1.4" fill="#B55638" />
      {/* Side arms */}
      <rect x="3" y="13.5" width="5" height="6" rx="2" fill="#C96545" />
      <rect x="28" y="13.5" width="5" height="6" rx="2" fill="#C96545" />
      {/* Chunky pixel-sculpted head/body */}
      <rect x="6.5" y="7" width="23" height="19" rx="4.5" fill="url(#footer-claude-grad)" />
      <rect x="8.5" y="8" width="19" height="2.2" rx="1.1" fill="#F7BA9F" opacity="0.55" />
      {/* Eyes */}
      <rect x="11.5" y="13.2" width="2.8" height="4.4" rx="1" fill="#141413" />
      <rect x="21.7" y="13.2" width="2.8" height="4.4" rx="1" fill="#141413" />
      <circle cx="12.5" cy="14.4" r="0.6" fill="#FFFFFF" opacity="0.75" />
      <circle cx="22.7" cy="14.4" r="0.6" fill="#FFFFFF" opacity="0.75" />
    </svg>
  )
}

export function DeepSeekWhaleMascot({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={className}>
      <defs>
        <linearGradient id="footer-deepseek-grad" x1="6" y1="8" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#728BFF" />
          <stop offset="55%" stopColor="#4D6BFE" />
          <stop offset="100%" stopColor="#2A44C8" />
        </linearGradient>
      </defs>
      {/* Water spout */}
      <path d="M16.5 9.5c-.2-2.6-1.8-4.2-3.5-4.3" stroke="#9EB6FF" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M17.5 9.5c.3-2.9 2-4.6 3.9-4.5" stroke="#9EB6FF" strokeWidth="1.9" strokeLinecap="round" />
      {/* Body + upturned tail */}
      <path
        d="M5 20.5c0-6 4.7-10.2 11.4-10.2 4.8 0 8.2 2.4 9.6 6.2 1.8.2 3.3-1 3.7-2.8.5-2.1 2.7-2.6 3.7-1.1.8 1.2.4 3.4-1 4.6 1 1.4.8 3.3-.6 4.1-1.3.7-2.9.2-3.7-1-1.6 5.2-6 8.2-12.1 8.2C9.4 28.5 5 25.1 5 20.5Z"
        fill="url(#footer-deepseek-grad)"
      />
      {/* Belly */}
      <path
        d="M7.5 23.2c2.2 2.4 5.7 3.7 9.6 3.6 3.2-.1 5.9-1.2 7.5-3.1-2.5.9-5.8 1.1-9.3.8-3-.3-5.8-.9-7.8-1.3Z"
        fill="#EEF2FF"
      />
      {/* Eye + smile */}
      <circle cx="11.2" cy="18.2" r="1.9" fill="#16235E" />
      <circle cx="10.6" cy="17.6" r="0.65" fill="#FFFFFF" />
      <path d="M8.5 21.8c1.7.9 3.6.9 5.2.1" stroke="#16235E" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export function RustFerrisMascot({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={className}>
      <defs>
        <linearGradient id="footer-ferris-grad" x1="8" y1="8" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF7133" />
          <stop offset="55%" stopColor="#F74C00" />
          <stop offset="100%" stopColor="#BD3500" />
        </linearGradient>
      </defs>
      {/* Left & right raised pincers */}
      <path d="M9.5 14.5C6.5 13 5 10 6.5 7.5c1.5.5 2.4 1.6 2.5 3.1 1.4-.6 2.7-.2 3.4.9-.8 1.4-1.7 2.4-2.9 3Z" fill="#E04300" />
      <path d="M26.5 14.5c3-1.5 4.5-4.5 3-7-1.5.5-2.4 1.6-2.5 3.1-1.4-.6-2.7-.2-3.4.9.8 1.4 1.7 2.4 2.9 3Z" fill="#E04300" />
      {/* Legs */}
      <path d="M9 24.5 5.5 28M12 26 9.5 30M24 26l2.5 4M27 24.5l3.5 3.5" stroke="#B33200" strokeWidth="2.4" strokeLinecap="round" />
      {/* Scalloped crab shell body */}
      <path
        d="M18 9c5.6 0 10.2 3.8 10.6 8.8.4 5-4 8.7-10.6 8.7S7 22.8 7.4 17.8C7.8 12.8 12.4 9 18 9Z"
        fill="url(#footer-ferris-grad)"
      />
      <ellipse cx="18" cy="12" rx="6.5" ry="1.8" fill="#FF9E70" opacity="0.45" />
      {/* Cute glossy eyes */}
      <circle cx="14.2" cy="17.2" r="2.2" fill="#1F1410" />
      <circle cx="21.8" cy="17.2" r="2.2" fill="#1F1410" />
      <circle cx="13.6" cy="16.5" r="0.8" fill="#FFFFFF" />
      <circle cx="21.2" cy="16.5" r="0.8" fill="#FFFFFF" />
      {/* Cheerful smile */}
      <path d="M15.4 21.3c1.5 1.1 3.7 1.1 5.2 0" stroke="#1F1410" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function HuggingFaceMascot({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={className}>
      <defs>
        <linearGradient id="footer-hf-grad" x1="8" y1="5" x2="28" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE666" />
          <stop offset="58%" stopColor="#FFD21E" />
          <stop offset="100%" stopColor="#FF9D00" />
        </linearGradient>
      </defs>
      {/* Head */}
      <circle cx="18" cy="16.5" r="11" fill="url(#footer-hf-grad)" />
      <ellipse cx="18" cy="9.2" rx="6.5" ry="2.2" fill="#FFF7C2" opacity="0.6" />
      {/* Happy closed eyes */}
      <path d="M12.2 14.5c.8-1.4 2.2-1.4 3 0" stroke="#1F1A00" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20.8 14.5c.8-1.4 2.2-1.4 3 0" stroke="#1F1A00" strokeWidth="1.8" strokeLinecap="round" />
      {/* Rosy cheeks */}
      <circle cx="11.2" cy="17.8" r="1.9" fill="#FF7A59" opacity="0.7" />
      <circle cx="24.8" cy="17.8" r="1.9" fill="#FF7A59" opacity="0.7" />
      {/* Smile */}
      <path d="M14.2 19.2c1.2 2.4 6.4 2.4 7.6 0Z" fill="#7C2D12" />
      {/* Hugging hands */}
      <rect x="6.5" y="21.5" width="8" height="7" rx="3.5" fill="#FFD21E" stroke="#D98200" strokeWidth="1.2" />
      <rect x="21.5" y="21.5" width="8" height="7" rx="3.5" fill="#FFD21E" stroke="#D98200" strokeWidth="1.2" />
      <path d="M10.5 22.8v2.2M25.5 22.8v2.2" stroke="#D98200" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

export function PostgresSlonikMascot({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={className}>
      <defs>
        <linearGradient id="footer-pg-grad" x1="7" y1="6" x2="29" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4F86B3" />
          <stop offset="55%" stopColor="#336791" />
          <stop offset="100%" stopColor="#1E4362" />
        </linearGradient>
      </defs>
      {/* Big elephant ears */}
      <ellipse cx="9.2" cy="16.2" rx="4.8" ry="7.2" fill="#2A567A" />
      <ellipse cx="26.8" cy="16.2" rx="4.8" ry="7.2" fill="#2A567A" />
      <ellipse cx="9.2" cy="16.5" rx="2.6" ry="4.4" fill="#6D9EC7" opacity="0.55" />
      <ellipse cx="26.8" cy="16.5" rx="2.6" ry="4.4" fill="#6D9EC7" opacity="0.55" />
      {/* Head */}
      <circle cx="18" cy="15.5" r="8.2" fill="url(#footer-pg-grad)" />
      {/* Eyes */}
      <circle cx="14.5" cy="14.5" r="1.4" fill="#0F2436" />
      <circle cx="21.5" cy="14.5" r="1.4" fill="#0F2436" />
      <circle cx="14.1" cy="14" r="0.5" fill="#FFFFFF" />
      <circle cx="21.1" cy="14" r="0.5" fill="#FFFFFF" />
      {/* Tusks */}
      <path d="M13 19.5c-1.1 1.6-1.2 3.3-.2 4.3" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M23 19.5c1.1 1.6 1.2 3.3.2 4.3" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
      {/* Curved trunk */}
      <path
        d="M18 16.5c0 4.8.2 8 1.8 9.8 1.2 1.3 3.2 1.2 4.1-.1"
        stroke="#336791"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M18 16.5c0 4.8.2 8 1.8 9.8 1.2 1.3 3.2 1.2 4.1-.1"
        stroke="#4F86B3"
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
          <stop offset="0%" stopColor="#4B8BBE" />
          <stop offset="60%" stopColor="#3776AB" />
          <stop offset="100%" stopColor="#26557D" />
        </linearGradient>
        <linearGradient id="footer-py-gold" x1="14" y1="14" x2="28" y2="31" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE873" />
          <stop offset="60%" stopColor="#FFD43B" />
          <stop offset="100%" stopColor="#D9A404" />
        </linearGradient>
      </defs>
      {/* Blue python */}
      <path
        d="M17.8 5.5c-5.2 0-4.9 2.3-4.9 2.3v2.4h5v.7H11c-2.9 0-5.4 1.7-5.4 5.1 0 3.4 2.2 5 4.8 5h2.2v-2.4c0-2.1 1.8-3.9 3.9-3.9h5.4c1.9 0 3.4-1.5 3.4-3.4V8.9c0-1.9-1.6-3.4-3.5-3.4h-4Z"
        fill="url(#footer-py-blue)"
      />
      <circle cx="15" cy="8.2" r="1.05" fill="#FFFFFF" />
      {/* Gold python */}
      <path
        d="M18.2 30.5c5.2 0 4.9-2.3 4.9-2.3v-2.4h-5v-.7H25c2.9 0 5.4-1.7 5.4-5.1 0-3.4-2.2-5-4.8-5h-2.2v2.4c0-2.1-1.8 3.9-3.9 3.9h-5.4c-1.9 0-3.4 1.5-3.4 3.4v2.4c0 1.9 1.6 3.4 3.5 3.4h4Z"
        fill="url(#footer-py-gold)"
      />
      <circle cx="21" cy="27.8" r="1.05" fill="#1E1B08" />
    </svg>
  )
}

export function OllamaLlamaMascot({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={className}>
      <defs>
        <linearGradient id="footer-ollama-grad" x1="10" y1="5" x2="26" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
      </defs>
      {/* Llama ears + fluffy head & body */}
      <path
        d="M12.2 11.8c-.9-4-.4-6.8 1.5-6.8 1.6 0 2.5 2.2 2.8 4.6.9-.2 2.1-.2 3 0 .3-2.4 1.2-4.6 2.8-4.6 1.9 0 2.4 2.8 1.5 6.8 2.1 1.6 3.2 4.3 3.2 7.8 0 6.2-3.4 10.6-9 10.6s-9-4.4-9-10.6c0-3.5 1.1-6.2 3.2-7.8Z"
        fill="url(#footer-ollama-grad)"
        stroke="#111111"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Cute tuft */}
      <path d="M16 10.8c.9-.8 3.1-.8 4 0" stroke="#CBD5E1" strokeWidth="1.4" strokeLinecap="round" />
      {/* Eyes */}
      <circle cx="14.2" cy="17.2" r="1.65" fill="#111111" />
      <circle cx="21.8" cy="17.2" r="1.65" fill="#111111" />
      <circle cx="13.7" cy="16.7" r="0.55" fill="#FFFFFF" />
      <circle cx="21.3" cy="16.7" r="0.55" fill="#FFFFFF" />
      {/* Snout & W-smile */}
      <ellipse cx="18" cy="21" rx="4.2" ry="3" fill="#FFFFFF" />
      <path d="M16.8 19.8h2.4l-1.2 1.2-1.2-1.2Z" fill="#111111" />
      <path d="M15.8 21.8c.5.8 1.6.9 2.2 0 .6.9 1.7.8 2.2 0" stroke="#111111" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function BunDumplingMascot({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={className}>
      <defs>
        <linearGradient id="footer-bun-grad" x1="8" y1="8" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="65%" stopColor="#FBF0DF" />
          <stop offset="100%" stopColor="#EAD7BC" />
        </linearGradient>
      </defs>
      {/* Plump steamed bun */}
      <path
        d="M18 7.5c2.2 0 3.7 1.1 5 2 3.8 1.8 7 5.2 7 10.2 0 5.6-4.8 9.8-12 9.8S6 25.3 6 19.7c0-5 3.2-8.4 7-10.2 1.3-.9 2.8-2 5-2Z"
        fill="url(#footer-bun-grad)"
        stroke="#14151A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Top pleat folds */}
      <path d="M15.2 10.2c.6 1.5 1.4 2.2 2.8 2.3M20.8 10.2c-.6 1.5-1.4 2.2-2.8 2.3" stroke="#CBB090" strokeWidth="1.3" strokeLinecap="round" />
      {/* Rosy cheeks */}
      <ellipse cx="11.2" cy="21" rx="2.1" ry="1.3" fill="#F472B6" opacity="0.82" />
      <ellipse cx="24.8" cy="21" rx="2.1" ry="1.3" fill="#F472B6" opacity="0.82" />
      {/* Glossy eyes & sweet smile */}
      <circle cx="13.8" cy="18.2" r="1.65" fill="#14151A" />
      <circle cx="22.2" cy="18.2" r="1.65" fill="#14151A" />
      <circle cx="13.3" cy="17.7" r="0.55" fill="#FFFFFF" />
      <circle cx="21.7" cy="17.7" r="0.55" fill="#FFFFFF" />
      <path d="M15.8 21.4c1 1.4 3.4 1.4 4.4 0" stroke="#14151A" strokeWidth="1.45" strokeLinecap="round" />
    </svg>
  )
}

export function DenoDinoMascot({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={className}>
      <defs>
        <linearGradient id="footer-deno-grad" x1="8" y1="6" x2="28" y2="31" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#DCE3EA" />
        </linearGradient>
      </defs>
      {/* Tiny back ridges */}
      <circle cx="10.2" cy="14" r="2" fill="#3ECC5F" />
      <circle cx="8.6" cy="18.5" r="2" fill="#70FFAF" />
      <circle cx="9.2" cy="23" r="1.8" fill="#3ECC5F" />
      {/* Clean monochrome Deno 2.0 dino silhouette */}
      <path
        d="M11 29.5c-1.8 0-3-1.4-2.8-3.6.3-4.6 1.5-10.2 3.2-14.2 1.5-3.4 4.4-5.2 8.1-5.2 4.3 0 7.7 2.8 7.7 6.8 0 2.5-1.4 4.6-3.7 5.7.9 2.3 1.5 5.4 1.2 8.2-.2 1.4-1.3 2.3-2.9 2.3H11Z"
        fill="url(#footer-deno-grad)"
        stroke="#121417"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Deno bright mint belly */}
      <path d="M16.5 19.8c2.6 0 4.5 2.4 4.5 6.2 0 1.4-.3 2.5-.9 3.5h-6.6c-.8-1-1.1-2.2-1-3.7.2-3.4 1.6-6 4-6Z" fill="#70FFAF" />
      {/* Eye + smile */}
      <circle cx="20.6" cy="12.2" r="1.85" fill="#121417" />
      <circle cx="20.1" cy="11.6" r="0.65" fill="#FFFFFF" />
      <path d="M21 15.8c1.5.5 3.1.2 4.1-.7" stroke="#121417" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export function RexieMascot({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={className}>
      <defs>
        <linearGradient id="footer-rex-grad" x1="8" y1="8" x2="28" y2="31" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="58%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>
      {/* Tiny golden Rex crown */}
      <path
        d="M14.5 9.2 13.8 5l2.7 2.1L18 4.4l1.5 2.7L22.2 5l-.7 4.2h-7Z"
        fill="#FACC15"
        stroke="#B45309"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Chunky emerald T-Rex body + tail */}
      <path
        d="M12.5 10.2c0-1.5 1.3-2.5 3-2.5h7.2c3.5 0 6.1 2.2 6.1 5.4 0 2.5-1.5 4.4-4 5.2.4 1.8.6 3.7.4 5.6 1.5-.3 3 .5 3.4 1.8.4 1.3-.4 2.7-1.9 3.1-1.8.5-4.3.7-7.2.7H14c-3 0-5.4-1.8-6.4-4.7-1.6-.6-2.9-1.7-3.4-3.3.9.2 1.8.1 2.6-.3 0-4.4 2.2-8.5 5.7-11Z"
        fill="url(#footer-rex-grad)"
      />
      {/* Mint belly */}
      <path d="M15.8 19.6c2.6 0 4.6 2.1 4.6 5.5 0 1.4-.3 2.7-.8 3.6h-5.6c-.8-.9-1.2-2.2-1.2-3.7 0-3.2 1.2-5.4 3-5.4Z" fill="#D1FAE5" />
      {/* Tiny T-Rex arm */}
      <path d="M21 20.6h2.8" stroke="#A7F3D0" strokeWidth="2.2" strokeLinecap="round" />
      {/* Friendly eye + grin */}
      <circle cx="21.5" cy="12.2" r="1.8" fill="#064E3B" />
      <circle cx="21" cy="11.6" r="0.6" fill="#FFFFFF" />
      <path d="M21.2 15.8c1.9.4 3.7 0 5-1" stroke="#064E3B" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export function QwenMascot({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={className}>
      <defs>
        <linearGradient id="footer-qwen-grad" x1="8" y1="6" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7F7BFF" />
          <stop offset="55%" stopColor="#615CED" />
          <stop offset="100%" stopColor="#3B34C4" />
        </linearGradient>
      </defs>
      {/* Rounded bear ears */}
      <circle cx="10.2" cy="10.5" r="3.6" fill="#615CED" />
      <circle cx="25.8" cy="10.5" r="3.6" fill="#615CED" />
      <circle cx="10.2" cy="10.5" r="1.8" fill="#C7C5FF" opacity="0.7" />
      <circle cx="25.8" cy="10.5" r="1.8" fill="#C7C5FF" opacity="0.7" />
      {/* Plump bear head/body */}
      <rect x="6.8" y="8.2" width="22.4" height="21.2" rx="10" fill="url(#footer-qwen-grad)" />
      <ellipse cx="18" cy="10.8" rx="6.5" ry="1.8" fill="#C7C5FF" opacity="0.35" />
      {/* Crisp white 4-point star forehead mark */}
      <path
        d="M18 11c.3 1.4.9 2 2.3 2.3-1.4.3-2 .9-2.3 2.3-.3-1.4-.9-2-2.3-2.3 1.4-.3 2-.9 2.3-2.3Z"
        fill="#FFFFFF"
      />
      {/* Lavender muzzle & eyes */}
      <ellipse cx="18" cy="22.4" rx="5.2" ry="3.6" fill="#EEF0FF" />
      <circle cx="13.5" cy="18.2" r="1.6" fill="#1B1647" />
      <circle cx="22.5" cy="18.2" r="1.6" fill="#1B1647" />
      <circle cx="13" cy="17.7" r="0.55" fill="#FFFFFF" />
      <circle cx="22" cy="17.7" r="0.55" fill="#FFFFFF" />
      <ellipse cx="18" cy="21.2" rx="1.5" ry="1" fill="#2F287A" />
      <path d="M16.2 23.3c.9.9 2.7.9 3.6 0" stroke="#2F287A" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

export function MiniMaxConchMascot({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={className}>
      <defs>
        <linearGradient id="footer-conch-grad" x1="8" y1="6" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF633A" />
          <stop offset="52%" stopColor="#F23064" />
          <stop offset="100%" stopColor="#E21680" />
        </linearGradient>
      </defs>
      {/* Spiral conch body */}
      <path
        d="M18 5.2c1.8 0 3 1.9 3.9 3.7 3.8 1.5 7.4 5.5 7.4 10.6 0 6-4.7 10.7-11.3 10.7S6.7 25.5 6.7 19.5c0-5.1 3.6-9.1 7.4-10.6.9-1.8 2.1-3.7 3.9-3.7Z"
        fill="url(#footer-conch-grad)"
      />
      {/* Sculpted spiral shell ridges */}
      <path d="M11.6 13.8c3.6 1.5 9.2 1.5 12.8 0" stroke="#FFD6DF" strokeWidth="1.5" strokeLinecap="round" opacity="0.72" />
      <path d="M9.6 18.6c5 1.8 11.8 1.8 16.8 0" stroke="#FFD6DF" strokeWidth="1.5" strokeLinecap="round" opacity="0.62" />
      {/* Pearly warm-cream inner shell opening */}
      <path
        d="M17.8 20.6c3.3 0 6 2.1 6 4.7s-2.7 4.4-6 4.4c-2.8 0-5.2-1.7-5.2-4.1 0-2.7 2.3-5 5.2-5Z"
        fill="#FFF5F7"
      />
      <path d="M16.5 23.6c1.5-.3 3.2.5 3.6 1.8" stroke="#F23064" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

export function KimiIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="5.5" y="5" width="2.8" height="14" rx="1.4" fill="currentColor" />
      <path
        d="M16.2 5.4 9.2 12M10.2 11.4 17 18.6"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="17.8" cy="6.2" r="2.1" fill="#1783FF" />
    </svg>
  )
}

export function ZhipuGlmIcon({ className }: { className?: string }) {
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
      <path d="M6 6.5h11.5L6.5 17.5H18" />
      <circle cx="18" cy="11.5" r="1.5" fill="#7DD3FC" stroke="none" />
    </svg>
  )
}

export function TypeScriptIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M4.2 10.2h7.6M8 10.2v8.6"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.4 11.4c-.8-.9-2-1.3-3.2-1.2-1.6.1-2.7 1-2.7 2.3 0 1.4 1.1 2 2.8 2.4 1.6.4 2.8.9 2.8 2.3 0 1.4-1.3 2.3-3 2.3-1.4 0-2.6-.5-3.4-1.4"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ReactIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1.4">
        <ellipse cx="12" cy="12" rx="9.5" ry="3.7" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(120 12 12)" />
      </g>
    </svg>
  )
}

export function TailwindIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 6c-2.9 0-4.7 1.4-5.4 4.3 1.1-1.4 2.4-2 3.8-1.6.8.2 1.4.8 2 1.4 1 1 2.2 2.2 4.8 2.2 2.9 0 4.7-1.4 5.4-4.3-1.1 1.4-2.4 2-3.8 1.6-.8-.2-1.4-.8-2-1.4C15.8 7.2 14.6 6 12 6ZM6.6 12.5c-2.9 0-4.7 1.4-5.4 4.3 1.1-1.4 2.4-2 3.8-1.6.8.2 1.4.8 2 1.4 1 1 2.2 2.2 4.8 2.2 2.9 0 4.7-1.4 5.4-4.3-1.1 1.4-2.4 2-3.8 1.6-.8-.2-1.4-.8-2-1.4-1-1-2.2-2.2-4.8-2.2Z"
        fill="#38BDF8"
      />
    </svg>
  )
}

export function RedisIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <path d="m12 4.2 8 3.3-8 3.3-8-3.3 8-3.3Z" fill="currentColor" />
      <path
        d="m4.5 11.7 7.5 3.1 7.5-3.1M4.5 15.6l7.5 3.1 7.5-3.1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SupabaseIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M13.3 20.6c-.5.6-1.5.3-1.5-.5v-7.4h7.5c1.1 0 1.7 1.2 1 2.1l-7 5.8Z"
        fill="#3ECF8E"
      />
      <path
        d="M10.7 3.4c.5-.6 1.5-.3 1.5.5v7.4H4.7c-1.1 0-1.7-1.2-1-2.1l7-5.8Z"
        fill="#249361"
      />
    </svg>
  )
}

export function CloudflareIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M17.3 17.5H6.5a3.3 3.3 0 0 1-.4-6.6 4.7 4.7 0 0 1 9-1.1 3.2 3.2 0 0 1 2.5 1.3 3.3 3.3 0 0 1 3 3.3 3.1 3.1 0 0 1-3.3 3.1Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function CursorIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 3.2 19.6 7.6v8.8L12 20.8V12l7.6-4.4L12 3.2Z" fill="#CBD5E1" />
      <path d="M12 3.2 4.4 7.6v8.8L12 20.8V12L4.4 7.6 12 3.2Z" fill="#94A3B8" />
      <path d="M12 3.2 19.6 7.6 12 12 4.4 7.6 12 3.2Z" fill="#FFFFFF" />
    </svg>
  )
}

export function NodeJsIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 3.2 19.6 7.6v8.8L12 20.8l-7.6-4.4V7.6L12 3.2Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 15.2V8.8l5.6 6.4V8.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function FigmaIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M9 3.5h3v5.5H9a2.75 2.75 0 0 1 0-5.5Z" fill="#F24E1E" />
      <path d="M12 3.5h3a2.75 2.75 0 0 1 0 5.5h-3V3.5Z" fill="#FF7262" />
      <path d="M9 9h3v5.5H9A2.75 2.75 0 0 1 9 9Z" fill="#A259FF" />
      <circle cx="14.75" cy="11.75" r="2.75" fill="#1ABCFE" />
      <path d="M9 14.5h3v2.75a2.75 2.75 0 1 1-5.5 0A2.75 2.75 0 0 1 9 14.5Z" fill="#0ACF83" />
    </svg>
  )
}
