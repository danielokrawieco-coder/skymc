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

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LiveDot } from "@/components/ui/LiveDot";
import { McButton } from "@/components/ui/McButton";
import { bezier, useClock } from "@/lib/anim";
import { pxc, vt } from "@/lib/cls";
import { brand } from "@/configs/brand";
import { nav } from "@/configs/nav";
import { fmt } from "@/lib/data";

const BARS = [
  { closed: { top: 13, rotate: 0, opacity: 1, scaleX: 1 }, open: { top: 19, rotate: 45, opacity: 1, scaleX: 1 } },
  { closed: { top: 19, rotate: 0, opacity: 1, scaleX: 1 }, open: { top: 19, rotate: 0, opacity: 0, scaleX: 0.2 } },
  { closed: { top: 25, rotate: 0, opacity: 1, scaleX: 1 }, open: { top: 19, rotate: -45, opacity: 1, scaleX: 1 } },
];

const DELAYS = [0.08, 0.13, 0.18, 0.23];

export function Nav({ current, online, live }: { current: string; online: number; live: boolean }) {
  const [open, setOpen] = useState(false);
  const { reduced } = useClock();
  const items = nav.items.map((l) => ({ ...l, current: l.href === current }));
  const t = (s: number) => (reduced ? 0 : s);

  return (
    <header className="pointer-events-none fixed top-3 right-0 left-0 z-50 px-[clamp(12px,3vw,24px)]">
      <nav
        aria-label={nav.ariaLabel}
        data-open={open}
        className="pointer-events-auto mx-auto box-border max-w-[1152px] rounded-[14px] bg-[rgba(15,16,17,.72)] py-[7px] pr-[7px] pl-[10px] shadow-[inset_0_0_0_1px_rgba(255,255,255,.06),inset_0_1px_0_rgba(255,255,255,.05),0_0_0_1px_rgba(0,0,0,.5),0_10px_32px_rgba(8,9,10,.6)] backdrop-blur-[16px] backdrop-saturate-150 [transition:background_.3s_ease,border-radius_.3s_ease] lt719:data-[open=true]:bg-[rgba(15,16,17,.94)]"
      >
        <div className="flex items-center justify-between gap-3">
          <Link
            href={nav.logoHref}
            className={`${pxc("font-semibold")} flex items-center gap-[10px] px-2 text-[17px] text-white no-underline`}
          >
            {brand.name}
          </Link>
          <div className="flex items-center gap-[2px] lt719:hidden">
            {items.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                aria-current={l.current ? "page" : undefined}
                className="rounded-[8px] px-3 py-2 text-[13px] text-soft [transition:background_.2s_ease,color_.2s_ease] hover:bg-[rgba(255,255,255,.06)] hover:text-white aria-[current=page]:bg-[rgba(255,255,255,.06)] aria-[current=page]:text-white"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 items-center gap-[7px] rounded-[8px] bg-[rgba(255,255,255,.04)] px-[10px] text-[12px] text-muted lt900:hidden">
              <LiveDot active={live} />
              <span className={`${vt} text-[12px] text-soft`}>{fmt(online)}</span> {nav.onlineSuffix}
            </span>
            <Link
              href={nav.shop.href}
              className="rounded-[10px] bg-white px-4 py-2 text-[13px] font-[510] text-ink no-underline [transition:filter_.15s_ease,box-shadow_.2s_ease] hover:text-ink hover:brightness-[.92] lt719:hidden"
            >
              {nav.shop.label}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? nav.menuCloseLabel : nav.menuOpenLabel}
              aria-expanded={open}
              className="relative hidden h-10 w-10 cursor-pointer rounded-[10px] border-0 bg-[rgba(255,255,255,.06)] p-0 lt719:block"
            >
              {BARS.map((b, i) => (
                <motion.span
                  key={i}
                  className="absolute left-3 h-[2px] w-4 bg-white"
                  initial={false}
                  animate={open ? b.open : b.closed}
                  transition={{
                    top: { duration: t(0.35), ease: bezier.menu },
                    rotate: { duration: t(0.35), ease: bezier.menu },
                    scaleX: { duration: t(0.35), ease: bezier.menu },
                    opacity: { duration: t(0.2), ease: bezier.css },
                  }}
                />
              ))}
            </button>
          </div>
        </div>
        <motion.div
          className="hidden overflow-hidden lt719:block"
          initial={false}
          animate={{ height: open ? "auto" : 0 }}
          transition={{ duration: t(0.45), ease: bezier.menu }}
        >
          <div className="mt-2 flex flex-col border-t-[0.5px] border-line px-1 pt-[10px] pb-1">
            {items.map((l, i) => (
              <motion.div
                key={l.label}
                initial={false}
                animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{
                  opacity: { duration: t(0.3), ease: bezier.css, delay: open ? t(DELAYS[i]) : 0 },
                  y: { duration: t(0.4), ease: bezier.sc, delay: open ? t(DELAYS[i]) : 0 },
                }}
              >
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={l.current ? "page" : undefined}
                  className={`flex min-h-[52px] font-[Tektur,ui-sans-serif,sans-serif] font-medium tracking-[-0.01em] items-center gap-[14px] rounded-[10px] px-[10px] text-[22px] text-white [transition:background_.2s_ease] hover:bg-[rgba(255,255,255,.05)] hover:text-white aria-[current=page]:bg-[rgba(255,255,255,.05)]`}
                >
                  <span className="w-5 font-[Tektur,sans-serif] text-[11px] font-semibold tracking-[.08em] text-dim">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {l.label}
                  <span aria-hidden="true" className="ml-auto text-[16px] text-dim">
                    {nav.drawerArrow}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
          <motion.div
            className="mt-[6px] flex items-center justify-between gap-3 border-t-[0.5px] border-line px-[10px] pt-3 pb-2"
            initial={false}
            animate={{ opacity: open ? 1 : 0 }}
            transition={{ duration: t(0.3), ease: bezier.css, delay: t(0.25) }}
          >
            <span className="inline-flex items-center gap-2 text-[13px] text-muted">
              <LiveDot active={live} />
              <span className={`${vt} text-white`}>{fmt(online)}</span> {nav.drawerOnlineSuffix}
            </span>
            <McButton small href={nav.shop.href}>
              {nav.shop.label}
            </McButton>
          </motion.div>
        </motion.div>
      </nav>
    </header>
  );
}
