type LogoProps = {
  size?: number;
  className?: string;
};

export default function Logo({ size = 72, className = "" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Yiğit Evci Brand's"
    >
      <defs>
        <radialGradient id="logo-bg" cx="50%" cy="38%" r="75%">
          <stop offset="0%" stopColor="#16213d" />
          <stop offset="100%" stopColor="#070a13" />
        </radialGradient>
        <linearGradient id="logo-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f3e8cf" />
          <stop offset="50%" stopColor="#c9a961" />
          <stop offset="100%" stopColor="#8f6a35" />
        </linearGradient>
      </defs>

      <circle cx="100" cy="100" r="98" fill="url(#logo-bg)" />
      <circle cx="100" cy="100" r="94" fill="none" stroke="url(#logo-gold)" strokeWidth="1.25" opacity="0.8" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="url(#logo-gold)" strokeWidth="0.5" opacity="0.5" />

      <text
        x="100"
        y="93"
        textAnchor="middle"
        fill="url(#logo-gold)"
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize="21"
        letterSpacing="1.5"
      >
        YİĞİT EVCİ
      </text>

      <line x1="58" y1="112" x2="82" y2="112" stroke="url(#logo-gold)" strokeWidth="0.75" />
      <circle cx="100" cy="112" r="1.6" fill="url(#logo-gold)" />
      <line x1="118" y1="112" x2="142" y2="112" stroke="url(#logo-gold)" strokeWidth="0.75" />

      <text
        x="100"
        y="128"
        textAnchor="middle"
        fill="url(#logo-gold)"
        fontFamily="'Inter', Arial, sans-serif"
        fontSize="10"
        letterSpacing="4"
      >
        BRAND&apos;S
      </text>
    </svg>
  );
}
