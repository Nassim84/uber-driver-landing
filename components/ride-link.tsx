"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { createPortal } from "react-dom"

type Phase = "idle" | "in" | "out"

const IN_MS = 450
const OUT_MS = 550

// Traînées de phares : position verticale, couleur, durée, délai
const STREAKS = Array.from({ length: 16 }, (_, i) => ({
  top: 6 + ((i * 37) % 88),
  color: ["#19cbd0", "#ffd6a0", "#ff3c46", "#19cbd0"][i % 4],
  duration: 380 + ((i * 53) % 260),
  delay: (i * 29) % 220,
  width: 20 + ((i * 17) % 35),
}))

/**
 * Lien vers le formulaire de devis avec une transition « départ en voiture » :
 * un rideau traversé de phares couvre l'écran, la page saute au devis, puis le rideau s'envole.
 */
export function RideLink({
  className,
  label,
  children,
}: {
  className?: string
  /** Texte sous le logo pendant la transition */
  label: string
  children: ReactNode
}) {
  const [phase, setPhase] = useState<Phase>("idle")
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const highlightForm = () => {
    const card = document.querySelector<HTMLElement>("[data-quote-card]")
    if (card) {
      card.classList.remove("ride-highlight")
      void card.offsetWidth // relance l'animation si on reclique
      card.classList.add("ride-highlight")
    }
    document.querySelector<HTMLInputElement>('#devis input[name="nom"]')?.focus({ preventScroll: true })
  }

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("devis")
    if (!target || phase !== "idle") return
    e.preventDefault()

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      target.scrollIntoView()
      highlightForm()
      return
    }

    setPhase("in")
    timers.current.push(
      window.setTimeout(() => {
        // L'écran est couvert : on saute directement au devis
        target.scrollIntoView({ behavior: "instant" })
        history.replaceState(null, "", "#devis")
        setPhase("out")
      }, IN_MS),
      window.setTimeout(() => {
        setPhase("idle")
        highlightForm()
      }, IN_MS + OUT_MS),
    )
  }

  return (
    <>
      <a href="#devis" onClick={onClick} className={className}>
        {children}
      </a>
      {phase !== "idle" &&
        createPortal(
          <div
            aria-hidden="true"
            className={`fixed inset-0 z-[100] overflow-hidden bg-[#05070a] ${
              phase === "in" ? "animate-[ride-wipe-in_450ms_cubic-bezier(0.7,0,0.3,1)_forwards]" : "animate-[ride-wipe-out_550ms_cubic-bezier(0.7,0,0.3,1)_forwards]"
            }`}
          >
            <div className="absolute top-1/2 left-1/2 size-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-[120px]" />
            {STREAKS.map((s, i) => (
              <span
                key={i}
                className="absolute left-0 h-[2px] rounded-full animate-[ride-streak_linear_infinite]"
                style={{
                  top: `${s.top}%`,
                  width: `${s.width}vw`,
                  background: `linear-gradient(90deg, transparent, ${s.color})`,
                  boxShadow: `0 0 12px ${s.color}`,
                  animationDuration: `${s.duration}ms`,
                  animationDelay: `-${s.delay}ms`,
                }}
              />
            ))}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <span className="animate-[ride-logo_450ms_cubic-bezier(0.16,1,0.3,1)_both] font-display text-5xl font-extrabold tracking-tight sm:text-7xl">
                <span className="text-white">N-</span>
                <span className="text-primary [text-shadow:0_0_30px_rgba(25,203,208,0.6)]">drive</span>
              </span>
              <span className="animate-[ride-logo_450ms_120ms_cubic-bezier(0.16,1,0.3,1)_both] text-xs font-semibold tracking-[0.35em] text-white/60 uppercase">
                {label}
              </span>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
