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
import { motion } from "framer-motion";
import { useReveal } from "@/lib/anim";
import { px, pxc, sk, wrap } from "@/lib/cls";
import { sections } from "@/configs/links";
import { steps } from "@/configs/steps";
import { tpl } from "@/lib/data";

function Step({ s }: { s: (typeof steps.items)[number] }) {
  const rRef = useRef<HTMLLIElement>(null);
  const rStyle = useReveal(rRef);
  return (
    <motion.li
      ref={rRef}
      style={rStyle}
      className="flex flex-col gap-[10px] border-r-[0.5px] border-line px-6 py-7 [transition:background_.25s_ease] last:border-r-0 hover:bg-[rgba(255,255,255,.02)] lt820:border-r-0 lt820:border-b-[0.5px]"
    >
      <span className={`${pxc("font-normal")} text-[30px] leading-none text-dim`}>{s.n}</span>
      <span className={`${pxc("font-normal")} text-[20px] leading-[1.2] text-white`}>{s.title}</span>
      <span className="text-[15px] leading-[1.6] text-muted">{tpl(s.body)}</span>
    </motion.li>
  );
}

export function Steps() {
  const headRef = useRef<HTMLDivElement>(null);
  const headStyle = useReveal(headRef);
  return (
    <section id={sections.join} className={`${wrap} pt-[clamp(80px,10vw,128px)]`}>
      <motion.div ref={headRef} style={headStyle}>
        <p className={`${sk} m-0 text-[11px] text-muted`}>{steps.eyebrow}</p>
        <h2 className={`${px} mt-3 mb-0 max-w-[780px] text-[clamp(26px,3vw,40px)] leading-[1.1] text-white`}>
          {steps.title} <span className="text-muted">{steps.titleMuted}</span>
        </h2>
      </motion.div>
      <ol className="mt-12 mb-0 grid list-none grid-cols-3 border-t-[0.5px] border-[#383b3f] p-0 lt820:grid-cols-1">
        {steps.items.map((s) => (
          <Step key={s.n} s={s} />
        ))}
      </ol>
    </section>
  );
}
