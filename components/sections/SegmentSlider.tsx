"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { LogoMark } from "@/components/ui/LogoMark";
import { Tags } from "@/components/ui/Tags";
import { segmentSlides } from "@/lib/content";
import { cn, prefersReducedMotion, replayLogoAnimation } from "@/lib/utils";
import type { SegmentTile } from "@/types";

const N = segmentSlides.length;
/** Time each set of tiles is shown (ms). Drives the dot progress bar too. */
const DELAY = 8000;

function Media({ tile }: { tile: SegmentTile }) {
  const { media } = tile;
  if (media.type === "logo") {
    return (
      <div className="im lgt">
        <LogoMark label="HRTray" />
      </div>
    );
  }
  return (
    <div className="im">
      <Image
        src={media.src}
        alt=""
        fill
        sizes="(max-width: 560px) 100vw, (max-width: 900px) 45vw, 330px"
        className="rounded-2xl object-cover"
      />
      <span>{media.label}</span>
    </div>
  );
}

function Tile({ tile }: { tile: SegmentTile }) {
  const text = (
    <div className="q">
      <b>{tile.title}</b>
      {tile.tags ? (
        <>
          <p>{tile.body}</p>
          <Tags items={tile.tags} className="mt-2.5 mb-0" />
        </>
      ) : (
        <p className="mt-1.5">{tile.body}</p>
      )}
    </div>
  );
  return (
    <div className="pic">
      {tile.mediaFirst ? (
        <>
          <Media tile={tile} />
          {text}
        </>
      ) : (
        <>
          {text}
          <Media tile={tile} />
        </>
      )}
    </div>
  );
}

/** "Built for modern hiring teams" tiles: the whole set slides to the next one every few seconds. */
export function SegmentSlider() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const [running, setRunning] = useState(false);
  const [restartKey, setRestartKey] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const visibleRef = useRef(false);

  const stop = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    setRunning(false);
  }, []);

  const start = useCallback(() => {
    if (timerRef.current || prefersReducedMotion()) return;
    timerRef.current = setInterval(() => setCur((c) => (c + 1) % N), DELAY);
    setRunning(true);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0].isIntersecting;
        if (visibleRef.current) start();
        else stop();
      },
      { threshold: 0.35 },
    );
    observer.observe(root);
    const onVisibility = () => {
      if (document.hidden) stop();
      else if (visibleRef.current) start();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = null;
    };
  }, [start, stop]);

  // Replay the logo swirl on whichever tile set just became current.
  useEffect(() => {
    const current = rootRef.current?.querySelector<HTMLElement>('.pics[data-s="cur"]');
    if (current) replayLogoAnimation(current);
  }, [cur]);

  const select = (k: number) => {
    setCur(k);
    setRestartKey((r) => r + 1);
    if (timerRef.current) {
      stop();
      start();
    }
  };

  return (
    <div ref={rootRef} className="ps" id="ps">
      {segmentSlides.map((pair, k) => {
        const d = (k - cur + N) % N;
        const state = d === 0 ? "cur" : d === N - 1 ? "prev" : "next";
        return (
          <div key={k} className="pics" data-s={state} aria-hidden={d !== 0}>
            {pair.map((tile) => (
              <Tile key={tile.title} tile={tile} />
            ))}
          </div>
        );
      })}
      <div className={cn("pd", running && "run")} role="group" aria-label="Choose slide" style={{ "--pd": `${DELAY}ms` } as CSSProperties}>
        {segmentSlides.map((_, k) => (
          <button
            key={`${k}-${cur === k ? restartKey : 0}`}
            type="button"
            className={cn(cur === k && "on")}
            aria-label={`Show slide ${k + 1} of ${N}`}
            aria-current={cur === k ? "true" : undefined}
            onClick={() => select(k)}
          />
        ))}
      </div>
    </div>
  );
}
