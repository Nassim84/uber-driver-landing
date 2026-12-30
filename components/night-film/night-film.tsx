"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowRight, Clock, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react"
import { getDictionary, type Locale } from "@/lib/i18n"
import { RideLink } from "@/components/ride-link"
import { createFilmAudio, FILM_DURATION, setMuted, type FilmAudio } from "./film-audio"
import { createAssets, H, renderFrame, W, type FilmAssets } from "./film-scene"

type Status = "idle" | "playing" | "paused" | "ended"

/** Image affichée avant la lecture : la carte de fin avec le logo */
const POSTER_TIME = 19.2

export function NightFilm({ locale = "fr" }: { locale?: Locale }) {
  const t = getDictionary(locale).film
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const assetsRef = useRef<FilmAssets | null>(null)
  const audioRef = useRef<FilmAudio | null>(null)
  const rafRef = useRef(0)
  const timeRef = useRef(POSTER_TIME)
  const [status, setStatus] = useState<Status>("idle")
  const [muted, setMutedState] = useState(false)
  const [progress, setProgress] = useState(0)

  const draw = useCallback(
    (time: number) => {
      const canvas = canvasRef.current
      const assets = assetsRef.current
      if (!canvas || !assets) return
      const ctx = canvas.getContext("2d")!
      const scale = canvas.width / W
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      renderFrame(ctx, assets, t.scenes, time)
    },
    [t.scenes],
  )

  // Préparation : taille du canvas, police, première image
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let cancelled = false

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const width = Math.round(canvas.clientWidth * dpr)
      if (width && canvas.width !== width) {
        canvas.width = width
        canvas.height = Math.round((width * H) / W)
      }
      draw(timeRef.current)
    }

    // Le décor n'est dessiné qu'à l'approche de la section : rien à calculer au chargement
    const observer = new ResizeObserver(resize)
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        near.disconnect()
        document.fonts.ready.then(() => {
          if (cancelled) return
          assetsRef.current ??= createAssets(getComputedStyle(canvas).fontFamily)
          resize()
          observer.observe(canvas)
        })
      },
      { rootMargin: "800px 0px" },
    )
    near.observe(canvas)
    return () => {
      cancelled = true
      near.disconnect()
      observer.disconnect()
    }
  }, [draw])

  // Arrêt propre quand on quitte la page
  useEffect(
    () => () => {
      cancelAnimationFrame(rafRef.current)
      audioRef.current?.ctx.close()
    },
    [],
  )

  const loop = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    // L'horloge audio pilote l'image : son et animation restent synchronisés
    const time = audio.ctx.currentTime - audio.t0
    timeRef.current = time
    draw(time)
    setProgress(Math.min(1, Math.max(0, time / FILM_DURATION)))
    if (time >= FILM_DURATION) {
      setStatus("ended")
      audio.ctx.close()
      audioRef.current = null
      return
    }
    rafRef.current = requestAnimationFrame(loop)
  }, [draw])

  const start = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    audioRef.current?.ctx.close()
    const audio = createFilmAudio(muted)
    audioRef.current = audio
    audio.ctx.resume()
    setStatus("playing")
    rafRef.current = requestAnimationFrame(loop)
  }, [loop, muted])

  const togglePause = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    if (status === "playing") {
      await audio.ctx.suspend()
      cancelAnimationFrame(rafRef.current)
      setStatus("paused")
    } else {
      await audio.ctx.resume()
      setStatus("playing")
      rafRef.current = requestAnimationFrame(loop)
    }
  }, [loop, status])

  const toggleMute = useCallback(() => {
    setMutedState((m) => {
      if (audioRef.current) setMuted(audioRef.current, !m)
      return !m
    })
  }, [])

  // Le film se met en pause s'il sort de l'écran
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || status !== "playing") return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) togglePause()
    }, { threshold: 0.25 })
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [status, togglePause])

  // Le téléphone se redresse en entrant à l'écran
  const stageRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setInView(true), {
      threshold: 0.2,
    })
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  // Légère inclinaison 3D qui suit la souris (sans re-rendu React)
  const onPointerMove = (e: React.PointerEvent) => {
    const el = tiltRef.current
    if (!el || e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`
  }
  const onPointerLeave = () => {
    if (tiltRef.current) tiltRef.current.style.transform = ""
  }

  const showBigButton = status === "idle" || status === "ended" || status === "paused"
  const bigLabel = status === "paused" ? t.resume : status === "ended" ? t.replay : t.play
  const marquee = t.marquee.join(" · ") + " · "

  return (
    <section id="film" className="relative isolate scroll-mt-20 overflow-hidden bg-black py-24 lg:py-32">
      {/* Fond : grille, halo, texte géant qui défile */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <div className="absolute top-1/2 left-1/2 size-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[140px]" />
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden">
          <div className="film-motion flex w-max animate-[film-marquee_40s_linear_infinite] font-display text-[clamp(6rem,16vw,15rem)] leading-none font-extrabold whitespace-nowrap text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.09)]">
            <span>{marquee}</span>
            <span>{marquee}</span>
          </div>
        </div>
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-primary uppercase backdrop-blur">
            <Play className="size-3 fill-current" />
            {t.eyebrow} · 20 s
          </span>
          <h2 className="mt-6 bg-gradient-to-b from-white to-white/55 bg-clip-text font-display text-4xl font-bold tracking-tight text-balance text-transparent sm:text-6xl">
            {t.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">{t.text}</p>
        </div>

        <div
          ref={stageRef}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          className="relative mx-auto mt-14 max-w-5xl [perspective:1400px]"
        >
          {/* Cartes flottantes autour du téléphone (grand écran) */}
          <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
            <FloatingChip className="top-[12%] left-[4%]" delay="0s" inView={inView}>
              <Equalizer active={status === "playing"} />
              <ChipText title={t.chips.music} sub={t.chips.musicSub} />
            </FloatingChip>
            <FloatingChip className="bottom-[18%] left-[10%]" delay="-2s" inView={inView}>
              <span className="relative flex size-2.5">
                <span className="film-motion absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
              </span>
              <ChipText title={t.chips.place} sub={t.chips.placeSub} />
            </FloatingChip>
            <FloatingChip className="top-[20%] right-[6%]" delay="-1s" inView={inView}>
              <span className="text-lg text-[#f5c451]">★</span>
              <ChipText title={t.chips.rating} sub={t.chips.ratingSub} />
            </FloatingChip>
            <FloatingChip className="right-[3%] bottom-[12%]" delay="-3s" inView={inView}>
              <Clock className="size-4 text-primary" />
              <ChipText title={t.chips.always} sub={t.chips.alwaysSub} />
            </FloatingChip>
          </div>

          <div
            className={`film-motion mx-auto w-full max-w-[330px] transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              inView ? "translate-y-0 scale-100 opacity-100 [transform:rotateX(0deg)]" : "translate-y-16 scale-90 opacity-0 [transform:rotateX(28deg)]"
            }`}
          >
            <div ref={tiltRef} className="film-motion transition-transform duration-300 ease-out [transform-style:preserve-3d]">
              {/* Téléphone */}
              <div className="relative rounded-[3rem] bg-gradient-to-b from-zinc-600 via-zinc-800 to-zinc-900 p-[3px] shadow-[0_40px_120px_-20px_rgba(25,203,208,0.45)]">
                {/* Boutons latéraux */}
                <span className="absolute top-28 -left-[3px] h-10 w-[3px] rounded-l bg-zinc-600" />
                <span className="absolute top-44 -left-[3px] h-16 w-[3px] rounded-l bg-zinc-600" />
                <span className="absolute top-36 -right-[3px] h-20 w-[3px] rounded-r bg-zinc-600" />
                <div className="relative overflow-hidden rounded-[2.85rem] bg-black p-2.5">
                  <div className="relative overflow-hidden rounded-[2.3rem]">
                    <canvas
                      ref={canvasRef}
                      role="img"
                      aria-label={t.canvasLabel}
                      className="block aspect-[9/16] w-full font-display"
                    />
                    {/* Dynamic Island */}
                    <div className="absolute top-2.5 left-1/2 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
                    {/* Reflet de vitre */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />

                    {showBigButton && (
                      <button
                        type="button"
                        onClick={status === "paused" ? togglePause : start}
                        className="group absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/70 via-transparent to-transparent pb-[9%]"
                        aria-label={bigLabel}
                      >
                        <span className="flex items-center gap-3 rounded-full border border-white/15 bg-white/10 py-2 pr-5 pl-2 text-sm font-semibold text-white backdrop-blur-md transition-all group-hover:scale-105 group-hover:bg-white/15">
                          <span className="relative flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                            {status === "idle" && (
                              <span className="film-motion absolute inset-0 animate-ping rounded-full bg-primary/50" />
                            )}
                            {status === "ended" ? (
                              <RotateCcw className="relative size-5" />
                            ) : (
                              <Play className="relative ml-0.5 size-5 fill-current" />
                            )}
                          </span>
                          {bigLabel}
                        </span>
                      </button>
                    )}

                    {(status === "playing" || status === "paused") && (
                      <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/70 to-transparent p-4 pt-10">
                        {status === "playing" && (
                          <button
                            type="button"
                            onClick={togglePause}
                            aria-label={t.pause}
                            className="flex size-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/25"
                          >
                            <Pause className="size-4 fill-current" />
                          </button>
                        )}
                        <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/20">
                          <div className="h-full rounded-full bg-primary" style={{ width: `${progress * 100}%` }} />
                        </div>
                        <button
                          type="button"
                          onClick={toggleMute}
                          aria-label={muted ? t.unmute : t.mute}
                          className="flex size-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/25"
                        >
                          {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            {/* Reflet au sol */}
            <div className="mx-auto mt-6 h-6 w-3/4 rounded-[100%] bg-primary/30 blur-2xl" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <RideLink
            label={t.ctaTransition}
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-black transition-transform hover:-translate-y-0.5"
          >
            {t.cta}
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </RideLink>
          <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <Volume2 className="size-4 text-primary" />
            {t.soundHint}
          </span>
        </div>
      </div>
    </section>
  )
}

function FloatingChip({
  className,
  delay,
  inView,
  children,
}: {
  className: string
  delay: string
  inView: boolean
  children: React.ReactNode
}) {
  return (
    <div
      className={`absolute transition-all delay-500 duration-1000 ${inView ? "opacity-100" : "translate-y-6 opacity-0"} ${className}`}
    >
      <div
        className="film-motion flex animate-[film-float_6s_ease-in-out_infinite] items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 shadow-2xl backdrop-blur-xl"
        style={{ animationDelay: delay }}
      >
        {children}
      </div>
    </div>
  )
}

function ChipText({ title, sub }: { title: string; sub: string }) {
  return (
    <span className="flex flex-col">
      <span className="text-sm font-semibold text-white">{title}</span>
      <span className="text-xs text-muted-foreground">{sub}</span>
    </span>
  )
}

/** Petites barres d'égaliseur : elles dansent pendant la lecture */
function Equalizer({ active }: { active: boolean }) {
  return (
    <span className="flex h-5 items-end gap-[3px]">
      {[0, 0.2, 0.4, 0.1].map((d, i) => (
        <span
          key={i}
          className={`film-motion w-[3px] origin-bottom rounded-full bg-primary ${active ? "animate-[film-eq_0.5s_ease-in-out_infinite]" : ""}`}
          style={{ height: "100%", transform: active ? undefined : `scaleY(${0.35 + i * 0.12})`, animationDelay: `${-d}s` }}
        />
      ))}
    </span>
  )
}
