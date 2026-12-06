import { LOGO_CYAN, LOGO_WHITE, makeStreaks, TAGLINE, type IntroProps } from "./shared"

const STREAKS = makeStreaks(18)

/** 1. Cyber glitch : balayage, phares, logo en glitch, flash, portes qui s'ouvrent */
export function IntroCyber({ locale = "fr" }: IntroProps) {
  return (
    <div className="intro-curtain" style={{ "--intro-end": "1.85s" } as React.CSSProperties} aria-hidden="true">
      <div className="ic-panel ic-panel-top" />
      <div className="ic-panel ic-panel-bottom" />
      <div className="ic-fx">
        <div className="ic-scanlines" />
        <div className="ic-glow" />
        {STREAKS.map((s, i) => (
          <span
            key={i}
            className="ic-streak"
            style={{
              top: `${s.top}%`,
              width: `${s.width}vw`,
              background: `linear-gradient(90deg, transparent, ${s.color})`,
              boxShadow: `0 0 14px ${s.color}`,
              animationDuration: `${s.duration}ms`,
              animationDelay: `${120 + s.delay}ms`,
            }}
          />
        ))}
        <div className="ic-line" />
        <div className="ic-logo">
          <svg viewBox="0 0 64 64" className="ic-mark">
            <path className="ic-mark-white" d={LOGO_WHITE} />
            <path className="ic-mark-cyan" d={LOGO_CYAN} />
          </svg>
          <span className="ic-word" data-text="N-drive">
            <span className="text-white">N-</span>
            <span className="text-primary">drive</span>
          </span>
          <span className="ic-tagline">{TAGLINE[locale]}</span>
        </div>
      </div>
      <div className="ic-flash" />
    </div>
  )
}
