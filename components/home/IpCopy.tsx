/**
 * Copyright (c) 2025 Safe Code (safecode.space)
 *
 * This software is provided for personal and commercial use AS IS,
 * with the following conditions:
 *
 * You are allowed to use this code in your own projects and run it on your servers.
 * You are NOT allowed to modify, alter, or create derivative works based on this code.
 * You are NOT allowed to remove this copyright notice or claim this code as your own.
 * Redistribution of modified versions is strictly forbidden.
 *
 * The software is provided "AS IS", without warranty of any kind. The author
 * is not responsible for any damage, loss, or issues caused by the use of this software.
 */

import { useEffect, useRef } from "react";
import { animate, motion, useTransform } from "framer-motion";
import { Shine } from "@/components/ui/Shine";
import { bezier, useClock, useLoop } from "@/lib/anim";
import { sk, vt } from "@/lib/cls";
import { brand } from "@/configs/brand";
import { hero } from "@/configs/hero";
import { tpl } from "@/lib/data";

const ACCENT = brand.accent;

const PARTICLES = [
  { dx: -46, dy: -34, s: 6, c: ACCENT },
  { dx: -12, dy: -48, s: 4, c: "#8a8f98" },
  { dx: 26, dy: -42, s: 6, c: ACCENT },
  { dx: 54, dy: -16, s: 4, c: "#d0d6e0" },
  { dx: 58, dy: 18, s: 6, c: ACCENT },
  { dx: 30, dy: 44, s: 4, c: "#62666d" },
  { dx: -6, dy: 50, s: 6, c: ACCENT },
  { dx: -40, dy: 36, s: 4, c: "#d0d6e0" },
  { dx: -62, dy: 4, s: 6, c: "#8a8f98" },
  { dx: 14, dy: -26, s: 8, c: ACCENT },
];

function Caret() {
  const p = useLoop(1);
  const opacity = useTransform(p, (v) => (v < 0 || v < 0.5 ? 1 : 0));
  return (
    <motion.span style={{ color: ACCENT, opacity }}>{hero.ipCopy.caret}</motion.span>
  );
}

export function IpCopy({
  shown,
  copied,
  nonce,
  onCopy,
}: {
  shown: string;
  copied: boolean;
  nonce: number;
  onCopy: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const { reduced } = useClock();

  useEffect(() => {
    const el = ref.current;
    if (!nonce || !el || reduced) return;
    const a = animate(
      el,
      {
        boxShadow: [
          "rgba(255,255,255,.95) 0px 0px 0px 1px inset, rgba(255,255,255,.35) 0px 0px 0px 0px",
          "rgb(35,37,42) 0px 0px 0px 1px inset, rgba(255,255,255,0) 0px 0px 0px 16px",
        ],
      },
      { duration: 0.9, ease: [0, 0, 0.58, 1] },
    );
    a.then(() => {
      el.style.boxShadow = "";
    });
    return () => {
      a.stop();
      el.style.boxShadow = "";
    };
  }, [nonce, reduced]);

  return (
    <button
      ref={ref}
      type="button"
      onClick={onCopy}
      aria-label={tpl(brand.copyAriaLabel)}
      className="group @container relative flex w-full max-w-[460px] cursor-pointer items-center gap-[14px] rounded-[10px] border-0 bg-panel py-2 pr-2 pl-[10px] text-left text-inherit shadow-[inset_0_0_0_1px_rgb(35,37,42)] [transition:box-shadow_.2s_ease,background_.2s_ease] hover:bg-[#121315] hover:shadow-[inset_0_0_0_1px_rgb(98,102,109)] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white"
    >
      <span
        aria-hidden="true"
        className="flex h-10 w-10 flex-none items-center justify-center rounded-[6px] @max-[372px]:hidden bg-[#161718] shadow-[inset_0_0_0_1px_rgb(35,37,42)]"
      >
        <svg width="18" height="18" viewBox="0 0 9 9" shapeRendering="crispEdges">
          <rect x="0" y="1" width="9" height="7" fill="none" stroke="#8a8f98" strokeWidth="1" />
          <rect x="2" y="3" width="1" height="1" fill="#ffffff" />
          <rect x="3" y="4" width="1" height="1" fill="#ffffff" />
          <rect x="2" y="5" width="1" height="1" fill="#ffffff" />
          <rect x="5" y="5" width="2" height="1" fill="#ffffff" />
        </svg>
      </span>
      <span className="flex min-w-0 flex-auto flex-col">
        <span className={`${vt} overflow-hidden text-[18px] leading-[1.3] @max-[300px]:text-[16px] text-ellipsis whitespace-nowrap text-white`}>
          {shown}
          <Caret />
        </span>
      </span>
      <span
        className={`${sk} relative inline-flex min-h-11 flex-none items-center gap-2 overflow-hidden rounded-[4px] px-4 text-[12px] text-ink shadow-[inset_0_-4px_0_rgba(0,0,0,.28),inset_0_2px_0_rgba(255,255,255,.55),0_2px_0_rgba(0,0,0,.6)] [transition:transform_.08s_ease,box-shadow_.08s_ease] group-active:[transform:translateY(2px)] group-active:shadow-[inset_0_-1px_0_rgba(0,0,0,.28),inset_0_2px_0_rgba(255,255,255,.4),0_0_0_rgba(0,0,0,.6)]`}
        style={{ background: ACCENT }}
      >
        {copied && (
          <motion.svg
            key={nonce}
            width="12"
            height="12"
            viewBox="0 0 6 6"
            aria-hidden="true"
            shapeRendering="crispEdges"
            initial={reduced ? false : { scale: 0.6, opacity: 0 }}
            animate={{ scale: [0.6, 1.15, 1], opacity: [0, 1, 1] }}
            transition={{ duration: reduced ? 0 : 0.35, ease: bezier.sc, times: [0, 0.6, 1] }}
          >
            <path d="M0 3h1v1h1v1h1v-1h1v-1h1v-1h1v1h-1v1h-1v1h-1v1h-1v-1h-1v-1h-1z" fill="#08090a" />
          </motion.svg>
        )}
        {copied ? hero.ipCopy.copiedLabel : hero.ipCopy.copyLabel}
        <Shine width="30%" alpha={0.55} />
      </span>
      {copied && (
        <span key={nonce} aria-hidden="true" className="pointer-events-none absolute top-1/2 right-[60px] h-0 w-0 lt560:right-[50px]">
          {PARTICLES.map((p, i) => (
            <motion.span
              key={i}
              className="absolute top-0 left-0"
              style={{ width: p.s, height: p.s, background: p.c }}
              initial={reduced ? false : { x: -p.s / 2, y: -p.s / 2, scale: 1, opacity: 1 }}
              animate={reduced ? undefined : { x: -p.s / 2 + p.dx, y: -p.s / 2 + p.dy, scale: 0.3, opacity: 0 }}
              transition={{ duration: 0.7, ease: bezier.burst }}
            />
          ))}
        </span>
      )}
    </button>
  );
}
