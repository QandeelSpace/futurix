// Custom brand SVG icon set for FUTURIX

export function IconLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5eead4" />
          <stop offset="100%" stopColor="#0d9488" />
        </linearGradient>
      </defs>
      {/* Abstract F and graduation cap / book pages */}
      <path
        d="M6 8C6 6.89543 6.89543 6 8 6H24C25.1046 6 26 6.89543 26 8V11C26 11.5523 25.5523 12 25 12H8C7.44772 12 7 11.5523 7 11V8H6Z"
        fill="url(#logo-grad)"
      />
      <path
        d="M8 14H22C23.1046 14 24 14.8954 24 16V18C24 18.5523 23.5523 19 23 19H8C7.44772 19 7 18.5523 7 18V15C7 14.4477 7.44772 14 8 14Z"
        fill="url(#logo-grad)"
        opacity="0.85"
      />
      <path
        d="M8 21H18C19.1046 21 20 21.8954 20 23V24C20 24.5523 19.5523 25 19 25H8C7.44772 25 7 24.5523 7 24V22C7 21.4477 7.44772 21 8 21Z"
        fill="url(#logo-grad)"
        opacity="0.7"
      />
      {/* Education vertical pathway line */}
      <rect x="6" y="6" width="2" height="20" rx="1" fill="#2dd4bf" />
    </svg>
  );
}

export function IconEducation({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor">
      <path d="M12 2L2 7l10 5 10-5-10-5z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="3" strokeWidth="1.2" strokeDasharray="2 2" />
    </svg>
  );
}

export function IconMarketing({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor">
      <path d="M23 7V17M19 5v14M15 9v10M11 13v6M7 15v4" strokeLinecap="round" />
      <path d="M2 15h3a2 2 0 002-2v-2a2 2 0 00-2-2H2v6z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 9l4.5-4.5 4 4L22 3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="22" cy="3" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function IconProgramming({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor">
      <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 4v16" strokeLinecap="round" strokeDasharray="3 3" />
      <path d="M14 9h2M14 13h4" strokeLinecap="round" />
    </svg>
  );
}

export function IconEcosystem({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor">
      <circle cx="12" cy="12" r="2" fill="currentColor" fillOpacity="0.3" />
      <circle cx="4"  cy="6"  r="2" />
      <circle cx="20" cy="6"  r="2" />
      <circle cx="4"  cy="18" r="2" />
      <circle cx="20" cy="18" r="2" />
      <circle cx="12" cy="3"  r="1.5" />
      <circle cx="12" cy="21" r="1.5" />
      <path d="M6 6.5L10.5 11M13.5 13L18 17.5M18 6.5L13.5 11M10.5 13L6 17.5M12 5v5M12 14v5" strokeLinecap="round" />
    </svg>
  );
}

export function IconArrow({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function IconArrowUpRight({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12L12 4M6 4h6v6" />
    </svg>
  );
}

export function IconGlobe({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2c-4 4-4 16 0 20M12 2c4 4 4 16 0 20" strokeLinecap="round" />
    </svg>
  );
}

export function IconHandshake({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor">
      <path d="M9.5 14.5L7 12 2 14v5l4 2 4-2 4 2 4-2v-5l-5-2-3 2.5z" strokeLinejoin="round" />
      <path d="M7 12V7l5-3 5 3v5" strokeLinejoin="round" />
      <path d="M12 4v8" strokeLinecap="round" />
    </svg>
  );
}

export function IconCheck({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" strokeWidth="2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export function IconMail({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M2 8l10 6 10-6" strokeLinecap="round" />
    </svg>
  );
}

export function IconWhatsApp({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

export function IconSun({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" strokeLinecap="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

export function IconMoon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" strokeLinecap="round">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </svg>
  );
}

export function IconMenu({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" strokeLinecap="round">
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

export function IconX({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" strokeLinecap="round">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}
