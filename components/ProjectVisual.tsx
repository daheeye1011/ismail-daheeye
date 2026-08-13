export function ProjectVisual({
  accent,
  title,
  number,
}: {
  accent: string;
  title: string;
  number: string;
}) {
  return (
    <div
      className="relative min-h-[220px] overflow-hidden rounded-sm md:min-h-[320px]"
      style={{
        background: `linear-gradient(145deg, ${accent} 0%, color-mix(in srgb, ${accent} 35%, #161310) 100%)`,
      }}
      aria-hidden="true"
    >
      <div className="absolute inset-0 opacity-40 mix-blend-overlay">
        <svg className="h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="none">
          <rect width="400" height="300" fill="none" />
          <circle cx="320" cy="60" r="90" fill="white" opacity="0.12" />
          <circle cx="40" cy="260" r="120" fill="black" opacity="0.18" />
          <path d="M0 190 C 120 120, 220 260, 400 140" stroke="white" strokeWidth="1.2" fill="none" opacity="0.35" />
          <path d="M0 230 C 140 170, 240 280, 400 190" stroke="white" strokeWidth="0.8" fill="none" opacity="0.25" />
        </svg>
      </div>
      <div className="absolute inset-0 flex flex-col justify-between p-5 text-white">
        <span className="font-mono text-xs tracking-[0.2em] opacity-80">{number}</span>
        <p className="display max-w-[12ch] text-3xl leading-none">{title}</p>
      </div>
    </div>
  );
}
