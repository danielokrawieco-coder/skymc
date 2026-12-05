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

import { useState, useRef } from "react";
import { motion, useMotionTemplate, useTransform } from "framer-motion";
import { Sprite } from "@/components/ui/Sprite";
import { bezier, useClock, useReveal } from "@/lib/anim";
import { px, pxc, sk, vt, wrap } from "@/lib/cls";
import { modes, type ModeItem } from "@/configs/modes";
import { sections } from "@/configs/links";
import { fmt } from "@/lib/data";

function Card({ m, online }: { m: ModeItem; online: number }) {
  const [hover, setHover] = useState(false);
  const revealRef = useRef<HTMLAnchorElement>(null);
  const revealStyle = useReveal(revealRef);
  const { time, reduced } = useClock();
  const angle = useTransform(time, (t) => (reduced ? 0 : ((t / 3200) % 1) * 360));
  const border = useMotionTemplate`conic-gradient(from ${angle}deg,rgba(255,255,255,0) 0deg,rgba(255,255,255,.95) 50deg,rgba(255,255,255,.35) 95deg,rgba(255,255,255,0) 150deg,rgba(255,255,255,0) 200deg,rgba(208,214,224,.55) 260deg,rgba(255,255,255,0) 320deg)`;
  const fade = { duration: 0.35, ease: bezier.css };
  const state = hover ? "on" : "off";

  return (
    <motion.a
      ref={revealRef}
      href={m.href}
      style={revealStyle}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && setHover(true)}
      onBlur={() => setHover(false)}
      initial={false}
      animate={state}
      variants={{
        off: { boxShadow: "rgb(35,37,42) 0px 0px 0px 1px inset, rgba(8,9,10,0) 0px 0px 0px 0px" },
        on: { boxShadow: "rgb(35,37,42) 0px 0px 0px 1px inset, rgba(8,9,10,.7) 0px 18px 40px 0px" },
      }}
      transition={{ duration: 0.3, ease: bezier.css }}
      className="relative isolate flex min-w-0 flex-col overflow-hidden rounded-[12px] bg-panel text-inherit no-underline outline-none hover:text-inherit"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] rounded-[inherit] p-px [-webkit-mask-composite:xor] [mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]"
        style={{ background: border }}
        variants={{ off: { opacity: 0 }, on: { opacity: 1 } }}
        transition={fade}
      />
      <div className="relative box-content flex h-[clamp(220px,21vw,280px)] items-end justify-center overflow-hidden border-b-[0.5px] border-line bg-[linear-gradient(180deg,#0f1011_30%,#1a1b1d_100%)]">
        <span
          className={`${sk} absolute top-4 left-4 z-[1] rounded-[4px] bg-[rgba(255,255,255,0.05)] px-[6px] py-[2px] text-[10px] leading-[1.6] text-soft shadow-[inset_0_0_0_1px_rgb(35,37,42)]`}
        >
          {m.tag}
        </span>
        <span className={`${vt} absolute top-[17px] right-4 z-[1] inline-flex items-center gap-[6px] text-[12px] text-muted`}>
          <span className="h-[6px] w-[6px] bg-live" />
          {fmt(online)}
        </span>
        <motion.div
          className="relative z-[1] -mb-[2px] h-[84%] origin-bottom"
          variants={{
            off: { scale: 1, filter: "grayscale(0.15) brightness(0.9)" },
            on: { scale: 1.04, filter: "grayscale(0) brightness(1)" },
          }}
          transition={{ duration: 0.45, ease: bezier.sc }}
        >
          <Sprite name={m.sprite} label={m.alt} playing={hover} className="h-full" />
        </motion.div>
      </div>
      <div className="flex flex-1 flex-col gap-2 px-5 pt-5 pb-6">
        <div className="flex items-center justify-between">
          <h3 className={`${pxc("font-normal")} m-0 text-[24px] leading-[1.1] text-white`}>{m.name}</h3>
          <span aria-hidden="true" className="text-[16px] text-dim">
            {modes.cardArrow}
          </span>
        </div>
        <p className="m-0 flex-1 text-[14px] leading-[1.55] text-muted">{m.description}</p>
        <div className="mt-2 flex flex-wrap gap-[6px]">
          {m.chips.map((c) => (
            <span key={c} className="rounded-[4px] bg-[rgba(255,255,255,0.05)] px-[6px] text-[12px] leading-5 text-muted">
              {c}
            </span>
          ))}
        </div>
      </div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-40%] right-[10%] left-[10%] z-0 h-[70%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,255,255,.09),transparent)]"
        variants={{ off: { opacity: 0 }, on: { opacity: 1 } }}
        transition={fade}
      />
    </motion.a>
  );
}

export function Modes() {
  const headRef = useRef<HTMLDivElement>(null);
  const headStyle = useReveal(headRef);
  return (
    <section id={sections.modes} className={`${wrap} pt-[clamp(64px,8vw,96px)]`}>
      <motion.div ref={headRef} style={headStyle} className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className={`${sk} m-0 text-[11px] text-muted`}>{modes.eyebrow}</p>
          <h2 className={`${px} mt-3 mb-0 text-[clamp(32px,4vw,54px)] leading-[1.02] text-white`}>
            {modes.title} <span className="text-muted">{modes.titleMuted}</span>
          </h2>
        </div>
        <p className="m-0 max-w-[380px] text-[15px] leading-[1.6] text-muted">
          {modes.description.before}{" "}
          <span className={`${vt} rounded-[4px] bg-[rgba(255,255,255,0.05)] px-[6px] py-px text-[12px] text-soft`}>{modes.description.command}</span>{" "}
          {modes.description.after}
        </p>
      </motion.div>
      <div className="mt-12 grid grid-cols-4 gap-3 lt1080:grid-cols-2 lt560:grid-cols-1">
        {modes.items.map((m) => (
          <Card key={m.name} m={m} online={m.online} />
        ))}
      </div>
    </section>
  );
}
