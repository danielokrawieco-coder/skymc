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

import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { DiscordIcon, GridBg, McButton } from "@/components/ui/McButton";
import { Sprite } from "@/components/ui/Sprite";
import { ease, useClock, useLoop, useReveal, useTrack } from "@/lib/anim";
import { discord } from "@/configs/discord";
import { pxc, px, wrap } from "@/lib/cls";

const ORBS = [
  { left: "18%", sx: -14, d: 0, s: 7, c: "#ffffff" },
  { left: "34%", sx: 10, d: -0.6, s: 5, c: "#ffffff" },
  { left: "52%", sx: -8, d: -1.3, s: 7, c: "#ffffff" },
  { left: "68%", sx: 16, d: -2, s: 5, c: "#ffffff" },
  { left: "80%", sx: -6, d: -2.7, s: 7, c: "#d0d6e0" },
  { left: "44%", sx: 20, d: -3.2, s: 4, c: "#8a8f98" },
];

function Orb({ left, sx, d, s, c }: (typeof ORBS)[number]) {
  const p = useLoop(3.6, d);
  const opacity = useTrack(p, [0, 0.15, 1], [0, 1, 0], ease.out, 1);
  const transform = useTrack(p, [0, 1], [0, 1], ease.out, Number.NaN, (v) =>
    Number.isNaN(v) ? "none" : `translate(${sx * v}px, ${-170 * v}px) scale(${0.6 + 0.4 * v})`,
  );
  return (
    <motion.span
      className="absolute bottom-[22%] z-[1] shadow-[0_0_10px_rgba(255,255,255,.5)]"
      style={{ left, width: s, height: s, background: c, opacity, transform }}
    />
  );
}

const DOT_TIMES = [0, 0.3, 0.6, 1];

function Dot({ delay }: { delay: number }) {
  const p = useLoop(1, delay);
  const y = useTrack(p, DOT_TIMES, [0, -3, 0, 0], ease.inOut, 0);
  const opacity = useTrack(p, DOT_TIMES, [0.35, 1, 0.35, 0.35], ease.inOut, 1);
  return <motion.i className="block h-[5px] w-[5px] bg-dim" style={{ y, opacity }} />;
}

function Bubble() {
  const p = useLoop(7);
  const times = [0, 0.05, 0.86, 0.94, 1];
  const opacity = useTrack(p, times, [0, 1, 1, 0, 0], ease.sc, 1);
  const y = useTrack(p, times, [8, 0, 0, -6, -6], ease.sc, 0);
  const scale = useTrack(p, times, [0.92, 1, 1, 0.98, 0.98], ease.sc, 1);
  const dots = useTrack(p, [0, 0.3, 0.34, 1], [1, 1, 0, 0], ease.linear, 1);
  const msgOpacity = useTrack(p, [0, 0.32, 0.38, 1], [0, 0, 1, 1], ease.sc, 1);
  const msgY = useTrack(p, [0, 0.32, 0.38, 1], [3, 3, 0, 0], ease.sc, 0);
  const { reduced } = useClock();
  return (
    <motion.div
      className={`${pxc("font-medium", "tracking-[-0.01em]")} absolute top-0 right-[58%] z-[3] grid origin-bottom-right rounded-[12px_12px_3px_12px] bg-white px-[15px] py-[11px] text-[15px] whitespace-nowrap text-ink shadow-[0_8px_24px_rgba(8,9,10,.5)] lt820:right-[60%] lt719:right-auto lt719:left-1/2 lt719:-translate-x-1/2 lt719:w-max lt719:max-w-[min(260px,calc(100vw-96px))] lt719:text-[14px] lt719:whitespace-normal lt719:text-center`}
      style={{ opacity, y, scale }}
    >
      {!reduced && (
        <motion.span className="col-start-1 row-start-1 flex items-center gap-1" style={{ opacity: dots }}>
          <Dot delay={0} />
          <Dot delay={0.15} />
          <Dot delay={0.3} />
        </motion.span>
      )}
      <motion.span className="col-start-1 row-start-1" style={{ opacity: msgOpacity, y: msgY }}>
        {discord.bubble}
      </motion.span>
      <span className="absolute right-[-6px] bottom-0 h-[6px] w-[6px] bg-white" />
      <span className="absolute right-[-12px] bottom-[-6px] h-[6px] w-[6px] bg-white" />
    </motion.div>
  );
}

export function DiscordCta() {
  const rRef = useRef<HTMLDivElement>(null);
  const rStyle = useReveal(rRef);
  const { reduced } = useClock();
  return (
    <section className={`${wrap} pt-[clamp(64px,8vw,96px)] pb-[clamp(80px,10vw,128px)]`}>
      <motion.div
        ref={rRef}
        style={rStyle}
        className="relative grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-center gap-8 overflow-hidden rounded-[12px] bg-panel p-[clamp(28px,6vw,72px)] shadow-[inset_0_0_0_1px_rgb(35,37,42)] lt820:grid-cols-1"
      >
        <GridBg />
        <div className="relative min-w-0">
          <h2 className={`${px} m-0 text-[clamp(38px,5vw,66px)] leading-none text-white`}>
            {discord.title}
            <br />
            <span className="text-muted">{discord.titleMuted}</span>
          </h2>
          <p className="mt-5 mb-0 max-w-[460px] text-[16px] leading-[1.6] text-muted">{discord.description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <McButton href={discord.button.href}>
              <DiscordIcon />
              {discord.button.label}
            </McButton>
            <Link
              href={discord.secondary.href}
              className="group inline-flex min-h-11 items-center gap-2 text-[14px] text-soft no-underline [transition:color_.2s_ease] hover:text-white hover:underline hover:decoration-dim hover:underline-offset-[5px]"
            >
              {discord.secondary.label}{" "}
              <span aria-hidden="true" className="text-dim [transition:color_.2s_ease] group-hover:text-white">
                {discord.secondary.arrow}
              </span>
            </Link>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="relative mb-[calc(-1*clamp(28px,6vw,72px))] flex self-end justify-center"
        >
          <div className="relative flex justify-center pt-[72px]">
            <div className="pointer-events-none absolute bottom-0 left-1/2 h-[75%] w-[150%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(208,214,224,.13),transparent)]" />
            {!reduced && ORBS.map((o, i) => <Orb key={i} {...o} />)}
            <Bubble />
            <Sprite name={discord.sprite} className="relative z-[2] h-[clamp(250px,27vw,370px)]" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
