import React from 'react';

interface TechLogoProps {
  name: string;
  size?: number;
  brandColor?: string;
  logoUrl?: string;
  className?: string;
}

export const TECH_BRAND_COLORS: Record<string, string> = {
  flutter: '#02569B',
  dart: '#0175C2',
  python: '#3776AB',
  javascript: '#F7DF1E',
  typescript: '#3178C6',
  'c++': '#00599C',
  html: '#E34F26',
  css: '#1572B6',
  react: '#61DAFB',
  svelte: '#FF3E00',
  'node.js': '#339933',
  laravel: '#FF2D20',
  firebase: '#FFCA28',
  mongodb: '#47A248',
  mysql: '#4479A1',
  postgresql: '#4169E1',
  'rest api': '#18D7E5',
  gemini: '#8E75B2',
  openai: '#10A37F',
  tensorflow: '#FF6F00',
  'machine learning': '#8065FF',
  'generative ai': '#18D7E5',
  git: '#F05032',
  github: '#F5F5F7',
  n8n: '#EA4B71',
  docker: '#2496ED',
  linux: '#FCC624',
};

export function getTechBrandColor(name: string, override?: string): string {
  if (override) return override;
  const key = name.trim().toLowerCase();
  for (const [k, v] of Object.entries(TECH_BRAND_COLORS)) {
    if (key === k || key.includes(k)) return v;
  }
  return '#8065FF';
}

export const TechLogo: React.FC<TechLogoProps> = ({
  name,
  size = 28,
  brandColor,
  logoUrl,
  className = '',
}) => {
  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt={`${name} logo`}
        width={size}
        height={size}
        className={`object-contain ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  const key = name.trim().toLowerCase();
  const color = getTechBrandColor(name, brandColor);

  if (key.includes('flutter')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M14.314 2L4 12.314l3.182 3.182L20.678 2h-6.364z" fill="#47C5FB" />
        <path d="M14.314 11.172L8.772 16.714l3.182 3.182 8.724-8.724h-6.364z" fill="#47C5FB" />
        <path d="M11.954 19.896L14.314 22.256h6.364l-5.542-5.542-3.182 3.182z" fill="#00569E" />
        <path d="M8.772 16.714l3.182-3.182 3.182 3.182-3.182 3.182-3.182-3.182z" fill="#00B5F8" />
      </svg>
    );
  }

  if (key.includes('dart')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M6 6l6-3 8 8v7l-3 3H8l-5-5V8l3-2z" fill="#0175C2" />
        <path d="M6 6l9 3 5 9-3 3H8l-5-5V8l3-2z" fill="#40C4FF" fillOpacity="0.85" />
        <path d="M15 9l5 9v-7l-8-8 3 6z" fill="#004D8C" />
      </svg>
    );
  }

  if (key.includes('python')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M11.9 2C8.3 2 8.5 3.6 8.5 3.6v1.7h3.5v.5H6.1S3 5.5 3 9.2c0 3.7 2.7 3.6 2.7 3.6h1.6v-1.8s-.1-2.7 2.6-2.7h4.5s2.5 0 2.5-2.4V3.9S17.3 2 11.9 2zm-1.8 1.2a.7.7 0 110 1.4.7.7 0 010-1.4z" fill="#3776AB" />
        <path d="M12.1 22c3.6 0 3.4-1.6 3.4-1.6v-1.7H12v-.5h5.9s3.1.3 3.1-3.4c0-3.7-2.7-3.6-2.7-3.6h-1.6V13s.1 2.7-2.6 2.7H9.6s-2.5 0-2.5 2.4v2S6.7 22 12.1 22zm1.8-1.2a.7.7 0 110-1.4.7.7 0 010 1.4z" fill="#FFD43B" />
      </svg>
    );
  }

  if (key === 'javascript' || key.includes('javascript')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
        <text x="8" y="18" fill="#08080A" fontFamily="monospace" fontSize="10" fontWeight="900">JS</text>
      </svg>
    );
  }

  if (key === 'typescript' || key.includes('typescript')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
        <text x="8" y="18" fill="#FFFFFF" fontFamily="monospace" fontSize="10" fontWeight="900">TS</text>
      </svg>
    );
  }

  if (key.includes('c++')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#00599C" />
        <text x="6.2" y="15" fill="#FFFFFF" fontFamily="monospace" fontSize="8.5" fontWeight="900">C++</text>
      </svg>
    );
  }

  if (key === 'html' || key.includes('html')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#E34F26" />
        <path d="M12 4.5v15.4l5.2-1.5L18.4 4.5H12z" fill="#EF652A" />
        <path d="M7.5 8h9l-.3 2.5H9.8l.2 2.2h6l-.5 5-3.5 1-3.5-1-.2-2.5h2.2l.1 1.1 1.4.4 1.4-.4.2-2H8l-.5-6.3z" fill="#FFF" />
      </svg>
    );
  }

  if (key === 'css' || key.includes('css')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#1572B6" />
        <path d="M12 4.5v15.4l5.2-1.5L18.4 4.5H12z" fill="#33A9DC" />
        <path d="M7.5 8h9l-.3 2.5h-5.8l.2 2h5.4l-.5 5-3.5 1-3.5-1-.2-2.3h2.2l.1 1 1.4.4 1.4-.4.2-1.8H8L7.5 8z" fill="#FFF" />
      </svg>
    );
  }

  if (key.includes('react')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 12 12)" />
      </svg>
    );
  }

  if (key.includes('svelte')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M18.2 4.5c-1.8-2.5-5.3-3.2-7.8-1.5L5.7 6.1C3.9 7.3 3 9.4 3.4 11.5c.2 1 .7 1.8 1.4 2.5-.5.8-.7 1.8-.5 2.8.4 2.1 2 3.8 4.1 4.2 1.8.4 3.6-.1 5-1.1l4.7-3.1c1.8-1.2 2.7-3.3 2.3-5.4-.2-1-.7-1.8-1.4-2.5.5-.8.7-1.8.5-2.8-.2-.6-.5-1.1-.8-1.6z" fill="#FF3E00" />
        <path d="M10.5 17.5c-1.5.2-2.9-.7-3.3-2.1-.2-.6-.1-1.3.2-1.9l.3-.5.6.4c.8.6 1.8 1 2.8 1.1l.3.1-.1.3c-.1.4.1.9.5 1.1.4.2.9.2 1.3-.1l3.6-2.4c.5-.3.8-.9.7-1.5-.1-.6-.6-1.1-1.2-1.2-.5-.1-1 0-1.4.3l-1.5 1c-1.3.9-3 .9-4.3.1-1.3-.8-2-2.3-1.7-3.8.3-1.3 1.1-2.4 2.2-3.1l3.6-2.4c1.5-1 3.5-.7 4.6.7.6.7.8 1.6.7 2.5l-.1.6-.6-.4c-.8-.6-1.8-1-2.8-1.1l-.3-.1.1-.3c.1-.4-.1-.9-.5-1.1-.4-.2-.9-.2-1.3.1L8.9 8.6c-.5.3-.8.9-.7 1.5.1.6.6 1.1 1.2 1.2.5.1 1 0 1.4-.3l1.5-1c1.3-.9 3-.9 4.3-.1 1.3.8 2 2.3 1.7 3.8-.3 1.3-1.1 2.4-2.2 3.1l-3.6 2.4c-.6.2-1.3.3-2 .3z" fill="#FFF" />
      </svg>
    );
  }

  if (key.includes('node')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#339933" />
        <text x="6.5" y="15" fill="#FFFFFF" fontFamily="monospace" fontSize="8" fontWeight="900">JS</text>
      </svg>
    );
  }

  if (key.includes('laravel')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M4 6l4-2 4 2v8l4-2 4 2v4l-8 4-8-4V6z" stroke="#FF2D20" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M8 4v10l4 2V6" stroke="#FF2D20" strokeWidth="1.5" />
      </svg>
    );
  }

  if (key.includes('firebase')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M5 18L7.5 4.5c.2-.8 1.2-1 1.6-.2L12 9.5l3-3.5c.5-.6 1.5-.3 1.6.5L19 18l-7 4-7-4z" fill="#FFA000" />
        <path d="M12 9.5L19 18l-7 4-7-4 7-8.5z" fill="#FFCA28" />
      </svg>
    );
  }

  if (key.includes('mongo')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M12 2c3.5 4.2 5 7.5 5 11.2 0 3.6-2 6.2-5 7.8-3-1.6-5-4.2-5-7.8C7 9.5 8.5 6.2 12 2z" fill="#47A248" />
        <line x1="12" y1="6" x2="12" y2="22" stroke="#C5E1A5" strokeWidth="1.2" />
      </svg>
    );
  }

  if (key.includes('mysql') || key.includes('postgres')) {
    const c = key.includes('mysql') ? '#4479A1' : '#4169E1';
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <ellipse cx="12" cy="6" rx="7" ry="3" fill={c} fillOpacity="0.25" stroke={c} strokeWidth="1.6" />
        <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" stroke={c} strokeWidth="1.6" />
        <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" stroke={c} strokeWidth="1.6" />
      </svg>
    );
  }

  if (key.includes('rest')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="12" r="9" stroke="#18D7E5" strokeWidth="1.6" />
        <path d="M8 9l-3 3 3 3M16 9l3 3-3 3M13 8l-2 8" stroke="#18D7E5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes('gemini')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z" fill="#8E75B2" />
      </svg>
    );
  }

  if (key.includes('openai')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="12" r="8.5" stroke="#10A37F" strokeWidth="1.6" strokeDasharray="4 2" />
        <polygon points="12,6.5 17,9.5 17,14.5 12,17.5 7,14.5 7,9.5" stroke="#10A37F" strokeWidth="1.6" fill="#10A37F" fillOpacity="0.2" />
      </svg>
    );
  }

  if (key.includes('tensorflow')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M12 3l8 4.5v3.5l-4-2.2v3.2l2.5 1.4v3l-2.5-1.4v5l-4 2.2V3z" fill="#FF6F00" />
        <path d="M12 3L4 7.5V11l4-2.2V20l4 2.2V3z" fill="#FFA000" />
      </svg>
    );
  }

  if (key.includes('machine') || key.includes('generative')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="6" cy="7" r="2.2" fill={color} />
        <circle cx="6" cy="17" r="2.2" fill={color} />
        <circle cx="12" cy="12" r="2.6" fill="#18D7E5" />
        <circle cx="18" cy="7" r="2.2" fill="#8065FF" />
        <circle cx="18" cy="17" r="2.2" fill="#8065FF" />
        <path d="M8 8l2.5 2.5M8 16l2.5-2.5M13.5 10.5L16 8M13.5 13.5L16 16" stroke={color} strokeWidth="1.4" />
      </svg>
    );
  }

  if (key === 'git' || (key.includes('git') && !key.includes('github'))) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
        <circle cx="10" cy="9" r="1.5" fill="#FFF" />
        <circle cx="10" cy="15" r="1.5" fill="#FFF" />
        <circle cx="14.5" cy="12" r="1.5" fill="#FFF" />
        <path d="M10 10.5v3M10.5 9.5l3 2" stroke="#FFF" strokeWidth="1.4" />
      </svg>
    );
  }

  if (key.includes('github')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          fill="#F5F5F7"
        />
      </svg>
    );
  }

  if (key.includes('n8n')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="5" cy="12" r="2.5" stroke="#EA4B71" strokeWidth="1.8" />
        <circle cx="12" cy="7" r="2.5" stroke="#EA4B71" strokeWidth="1.8" />
        <circle cx="12" cy="17" r="2.5" stroke="#EA4B71" strokeWidth="1.8" />
        <circle cx="19" cy="12" r="2.5" stroke="#EA4B71" strokeWidth="1.8" />
        <path d="M7.2 10.7L9.8 8.3M7.2 13.3l2.6 2.4M14.2 8.3l2.6 2.4M14.2 15.7l2.6-2.4" stroke="#EA4B71" strokeWidth="1.5" />
      </svg>
    );
  }

  if (key.includes('docker')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <rect x="6" y="7" width="3" height="2.5" fill="#2496ED" />
        <rect x="10" y="7" width="3" height="2.5" fill="#2496ED" />
        <rect x="10" y="4" width="3" height="2.5" fill="#2496ED" />
        <rect x="6" y="10.5" width="3" height="2.5" fill="#2496ED" />
        <rect x="10" y="10.5" width="3" height="2.5" fill="#2496ED" />
        <rect x="14" y="10.5" width="3" height="2.5" fill="#2496ED" />
        <path d="M3 14h16.5c1 0 2 .5 2.5-1-.5 4-4 7-9.5 7C7 20 3.5 17.5 3 14z" fill="#2496ED" />
      </svg>
    );
  }

  if (key.includes('linux')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="12" r="9" fill="#15151A" stroke="#FCC624" strokeWidth="1.6" />
        <circle cx="10" cy="10" r="1.2" fill="#FFF" />
        <circle cx="14" cy="10" r="1.2" fill="#FFF" />
        <path d="M9.5 13.5L12 15l2.5-1.5-2.5-1-2.5 1z" fill="#FCC624" />
      </svg>
    );
  }

  // Clean branded monogram fallback
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="6" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.6" />
      <text x="12" y="15.5" textAnchor="middle" fill="#F5F5F7" fontFamily="monospace" fontSize="9" fontWeight="900">
        {name.slice(0, 2).toUpperCase()}
      </text>
    </svg>
  );
};
