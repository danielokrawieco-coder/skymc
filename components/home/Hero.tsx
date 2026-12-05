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

import { motion } from "framer-motion";
import { IpCopy } from "@/components/home/IpCopy";
import { LiveDot } from "@/components/ui/LiveDot";
import { GridBg } from "@/components/ui/McButton";
import { NumberFlow } from "@/components/ui/NumberFlow";
import { Sprite } from "@/components/ui/Sprite";
import { bezier, ease, useClock, useLoop, useRise, useTrack } from "@/lib/anim";
import { px, sk, vt, vtc, wrap } from "@/lib/cls";
import { hero } from "@/configs/hero";
import { modes } from "@/configs/modes";
import { fmt } from "@/lib/data";
import type { ServerStatus } from "@/lib/hooks";

const TILES = (() => {
  const out: { x: string; y: string; a: string; d: number }[] = [];
  for (let j = 0; j < 6; j++) {
    for (let k = 0; k < 17; k++) {
      if ((k + j) % 2 !== 0) continue;
      if (Math.abs(k - 8) > 7 - j) continue;
      out.push({
        x: `calc(50% + 1px + ${(k - 8) * 48 + 384}px)`,
        y: `calc(var(--hp) + ${j * 48}px)`,
        a: (0.075 - j * 0.011).toFixed(3),
        d: -(Math.abs(k - 8) + j) * 0.25,
      });
    }
  }
  return out;
})();

function Tile({ x, y, a, d }: { x: string; y: string; a: string; d: number }) {
  const p = useLoop(4, d);
  const opacity = useTrack(p, [0, 0.5, 1], [0.35, 1, 0.35], ease.inOut, 1);
  return (
    <motion.div
      className="absolute h-[47px] w-[47px]"
      style={{ left: x, bottom: y, background: `rgba(255,255,255,${a})`, opacity }}
    />
  );
}

export function Float({ className, children }: { className: string; children: React.ReactNode }) {
  const p = useLoop(6);
  const y = useTrack(p, [0, 0.5, 1], [0, -12, 0], ease.inOut, 0);
  return (
    <motion.div aria-hidden="true" className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}

export function Floor({ className, rest }: { className: string; rest: string }) {
  const p = useLoop(6);
  const opacity = useTrack(p, [0, 0.5, 1], [0.55, 0.35, 0.55], ease.inOut, 1);
  const transform = useTrack(p, [0, 0.5, 1], [1, 0.88, 1], ease.inOut, Number.NaN, (v) =>
    Number.isNaN(v) ? rest : `translateX(-50%) scale(${v})`,
  );
  return <motion.div aria-hidden="true" className={className} style={{ transform, opacity }} />;
}

function Delta({ delta, tick }: { delta: number; tick: number }) {
  const { reduced } = useClock();
  if (delta === 0) return null;
  return (
    <motion.span
      key={tick}
      className={`${vt} ml-auto inline-flex items-center gap-[3px] self-center rounded-[4px] bg-[rgba(255,255,255,.06)] px-[6px] py-[2px] text-[11px] text-soft`}
      initial={reduced ? false : { opacity: 0, y: 4 }}
      animate={reduced ? { opacity: 1, y: 0 } : { opacity: [0, 1, 1, 0], y: [4, 0, 0, 0] }}
      transition={{ duration: 2.6, ease: bezier.css, times: [0, 0.15, 0.75, 1] }}
    >
      {(delta > 0 ? hero.status.deltaUp : hero.status.deltaDown) + delta}
    </motion.span>
  );
}

export function Hero({
  status,
  ip,
}: {
  status: ServerStatus;
  ip: { shown: string; copied: boolean; nonce: number; copy: () => void };
}) {
  const { online, max, delta, tick, isOnline: live } = status;
  const r0 = useRise(0);
  const r1 = useRise(0.08);
  const r2 = useRise(0.16);
  const r3 = useRise(0.24);
  const r3b = useRise(0.24);

  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_55%_60%_at_72%_80%,rgba(208,214,224,0.08),rgba(208,214,224,0)_70%),linear-gradient(180deg,#08090a_0%,#0b0c0d_45%,#08090a_100%)] [--hp:clamp(64px,8vw,112px)] lt899:[--hp:40px]">
      <GridBg variant="hero" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_70%_at_72%_85%,#000_35%,transparent_80%)] lt899:bottom-auto lt899:h-full lt899:[transform:translateX(-384px)] lt899:[mask-image:radial-gradient(ellipse_90%_45%_at_50%_100%,#000_35%,transparent_80%)]"
      >
        {TILES.map((t, i) => (
          <Tile key={i} {...t} />
        ))}
      </div>
      <div
        className={`${wrap} relative z-[1] grid grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-end gap-[clamp(16px,3vw,32px)] pt-[clamp(112px,11vw,160px)] lt899:grid-cols-1 lt899:pt-[104px]`}
      >
        <div className="min-w-0 pb-[clamp(48px,7vw,104px)] lt899:pb-0">
          <motion.span
            {...r0}
            className="inline-flex items-center gap-2 rounded-full bg-[rgba(255,255,255,0.04)] py-1 pr-3 pl-1 text-[13px] text-soft shadow-[inset_0_0_0_1px_rgb(35,37,42)]"
          >
            <span className={`${sk} rounded-full bg-white px-[7px] text-[10px] leading-[18px] text-ink`}>{hero.badge.tag}</span>
            {hero.badge.text}
          </motion.span>
          <motion.h1
            {...r1}
            className={`${px} mt-7 mb-0 text-[clamp(36px,5.1vw,74px)] leading-none text-white lt719:text-[clamp(34px,10vw,46px)]`}
          >
            {hero.title}
            <br />
            <span className="text-muted">{hero.titleMuted}</span>
          </motion.h1>
          <motion.p
            {...r2}
            className="mt-6 mb-0 max-w-[470px] text-[clamp(15px,1.4vw,18px)] leading-[1.55] tracking-[-0.011em] text-muted"
          >
            {hero.description}
          </motion.p>
          <motion.div {...r3} className="mt-[clamp(24px,3vw,36px)]">
            <IpCopy shown={ip.shown} copied={ip.copied} nonce={ip.nonce} onCopy={ip.copy} />
          </motion.div>
        </div>

        <div className="relative h-[clamp(380px,45vw,620px)] min-w-0 lt899:flex lt899:h-auto lt899:flex-col lt899:items-center lt899:pt-2">
          <Floor
            rest="none"
            className="absolute bottom-0 left-[64%] h-10 w-[55%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(208,214,224,.22),transparent)] lt899:top-[310px] lt899:bottom-auto lt899:left-1/2 lt899:w-[70%]"
          />
          <Float className="absolute right-[4%] bottom-[4px] h-[92%] lt899:relative lt899:right-auto lt899:bottom-auto lt899:flex lt899:h-[340px] lt899:w-full lt899:justify-center">
            <Sprite name={hero.render.sprite} label={hero.render.alt} className="h-full" />
          </Float>

          <motion.div
            {...r3b}
            className="absolute top-[7%] left-0 box-border flex w-[clamp(210px,23vw,300px)] flex-col gap-[clamp(10px,1.1vw,14px)] rounded-[12px] bg-[rgba(15,16,17,0.86)] p-[clamp(14px,1.5vw,20px)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03),inset_0_1px_0_rgba(255,255,255,0.04),0_0_0_1px_rgba(0,0,0,0.6),0_4px_32px_rgba(8,9,10,0.6)] backdrop-blur-[10px] lt899:relative lt899:top-auto lt899:left-auto lt899:-mt-7 lt899:w-full lt899:max-w-[420px]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[13px] text-soft">
                <LiveDot size={8} radius={2} active={live} />
                {live ? hero.status.title : hero.status.titleOffline}
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className={`${vtc("tracking-[-0.02em]")} text-[clamp(34px,3.6vw,50px)] leading-none text-white`}>
                <NumberFlow value={online} />
              </span>
              <span className={`${vt} text-[14px] text-muted`}>{hero.status.slotsPrefix} {fmt(max)}</span>
              <Delta delta={delta} tick={tick} />
            </div>
            <div className="h-[6px] overflow-hidden rounded-[1px] bg-line">
              <motion.div
                className="h-full bg-white"
                initial={false}
                animate={{ width: `${(max > 0 ? Math.min(100, (online / max) * 100) : 0).toFixed(1)}%` }}
                transition={{ duration: 0.8, ease: bezier.sc }}
              />
            </div>
            <div className="flex flex-col gap-1 border-t-[0.5px] border-line pt-1">
              {modes.items.map((m) => (
                <div key={m.name} className="flex items-center justify-between pt-1 text-[13px]">
                  <span className="text-muted">{m.name}</span>
                  <span className={`${vt} text-[13px] text-soft`}>
                    <NumberFlow value={m.online} />
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <div aria-hidden="true" className="h-(--hp)" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[calc(var(--hp)+clamp(120px,14vw,200px))] bg-[linear-gradient(180deg,rgba(8,9,10,0)_0%,rgba(8,9,10,.55)_45%,rgba(8,9,10,.9)_75%,#08090a_100%)]"
      />
    </section>
  );
}
