/**
 * Light hero background: a pale blue-white wash, a very faint grid and soft
 * orange sweeps in the lower corners. Purely decorative (aria-hidden, no
 * images) — shared by the homepage Hero and PageHero so every top band on
 * the site has the same look.
 */
export function HeroBackdrop({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 520px at 78% 38%, #E4EEFF 0%, rgba(228,238,255,0) 70%), linear-gradient(180deg, #FAFCFF 0%, #F1F6FF 100%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(30,64,120,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(30,64,120,0.05) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 60% 40%, #000 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at 60% 40%, #000 20%, transparent 75%)",
        }}
      />
      {/* Orange sweeps, bottom-left and bottom-right */}
      <svg className="absolute -bottom-px left-0 h-[34%] w-[38%] min-h-[120px]" viewBox="0 0 400 240" preserveAspectRatio="none">
        <defs>
          <linearGradient id="hb-l" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#FF9A4D" stopOpacity="0.28" />
            <stop offset="1" stopColor="#FF9A4D" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 240 L0 70 C90 90 200 170 330 240 Z" fill="url(#hb-l)" />
      </svg>
      <svg className="absolute -bottom-px right-0 h-[40%] w-[44%] min-h-[120px]" viewBox="0 0 400 240" preserveAspectRatio="none">
        <defs>
          <linearGradient id="hb-r" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#FF9A4D" stopOpacity="0.3" />
            <stop offset="1" stopColor="#FF9A4D" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M400 240 L400 40 C300 70 150 160 60 240 Z" fill="url(#hb-r)" />
      </svg>
    </div>
  );
}
