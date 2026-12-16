"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { heroSlides } from "@/lib/content";
import { cn, prefersReducedMotion } from "@/lib/utils";

const N = heroSlides.length;
/** Time each slide is shown (ms). Drives the dot progress bar too. */
const DELAY = 6000;
/** Duration of the incoming slide's glide (ms); must match the CSS transform transition. */
const MOVE = 1700;

/**
 * Stacked screenshot slideshow: slides 2 & 3 wait masked inside the frame (peeking over the right edge);
 * every DELAY ms the next one glides over the current one, then the stack re-forms and fades back in.
 */
export function HeroSlideshow() {
  const rootRef = useRef<HTMLDivElement>(null);
  /** Slide that is (or is becoming) the front slide. */
  const [cur, setCur] = useState(0);
  /** Slide the stack positions are laid out around; lags `cur` while a glide is in flight. */
  const [base, setBase] = useState(0);
  const [incoming, setIncoming] = useState<number | null>(null);
  const [hold, setHold] = useState(false);
  const [ready, setReady] = useState(false);
  const [running, setRunning] = useState(false);
  const [restartKey, setRestartKey] = useState(0);

  const curRef = useRef(0);
  const busyRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const moveRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const visibleRef = useRef(false);

  const go = useCallback((target: number) => {
    const n = (target + N) % N;
    if (busyRef.current || n === curRef.current) return;
    busyRef.current = true;
    curRef.current = n;
    setCur(n);
    setIncoming(n);
    moveRef.current = setTimeout(() => {
      // Re-form the stack with transitions suppressed, then fade it back in on the next frames.
      setHold(true);
      setBase(n);
      setIncoming(null);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          setHold(false);
          busyRef.current = false;
        }),
      );
    }, MOVE);
  }, []);

  const stop = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    setRunning(false);
  }, []);

  const start = useCallback(() => {
    if (timerRef.current || prefersReducedMotion()) return;
    timerRef.current = setInterval(() => go(curRef.current + 1), DELAY);
    setRunning(true);
  }, [go]);

  const restart = useCallback(() => {
    stop();
    start();
    setRestartKey((k) => k + 1);
  }, [start, stop]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    // Enable the slide transitions only after the first paint so the initial layout doesn't animate.
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)));
    const observer = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0].isIntersecting;
        if (visibleRef.current) start();
        else stop();
      },
      { threshold: 0.3 },
    );
    observer.observe(root);
    const onVisibility = () => {
      if (document.hidden) stop();
      else if (visibleRef.current) start();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = null;
      if (moveRef.current) clearTimeout(moveRef.current);
    };
  }, [start, stop]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      go(curRef.current + 1);
      restart();
    } else if (e.key === "ArrowLeft") {
      go(curRef.current - 1);
      restart();
    }
  };

  return (
    <div
      ref={rootRef}
      className={cn("ss", ready && "ready")}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Product preview"
      onKeyDown={onKeyDown}
    >
      <div className="ss-stage">
        <div className="ss-frame">
          {heroSlides.map((slide, k) => (
            <figure
              key={slide.src}
              className={cn("ss-s", incoming === k && "in", hold && cur !== k && "hold")}
              data-p={incoming === k ? 0 : (k - base + N) % N}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                width={1126}
                height={498}
                quality={90}
                sizes="(max-width: 1000px) 100vw, 1000px"
                priority={k === 0}
              />
            </figure>
          ))}
        </div>
      </div>
      <div className={cn("ss-dots", running && "run")} role="group" aria-label="Choose slide" style={{ "--pd": `${DELAY}ms` } as CSSProperties}>
        {heroSlides.map((slide, k) => (
          <button
            key={`${slide.src}-${cur === k ? restartKey : 0}`}
            type="button"
            className={cn(cur === k && "on")}
            aria-label={`Slide ${k + 1}`}
            aria-current={cur === k ? "true" : undefined}
            onClick={() => {
              go(k);
              restart();
            }}
          />
        ))}
      </div>
    </div>
  );
}
