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

import { useMemo, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Floor } from "@/components/home/Hero";
import { DiscordIcon, GridBg, McButton } from "@/components/ui/McButton";
import { Sprite } from "@/components/ui/Sprite";
import { useReveal, useRise } from "@/lib/anim";
import { px, ring, sk, vt, wrap } from "@/lib/cls";
import { rules } from "@/configs/rules";
import { tpl } from "@/lib/data";

const RULES = rules.sections;

type Section = { id: string; n: number; title: string; rules: { n: string; text: string }[] };

function filter(q: string) {
  const query = q.trim().toLowerCase();
  let total = 0;
  let shown = 0;
  const sections: Section[] = [];
  RULES.forEach((sec, si) => {
    const rules: Section["rules"] = [];
    sec.rules.forEach((text, ri) => {
      total++;
      if (!query || text.toLowerCase().includes(query) || sec.title.toLowerCase().includes(query)) {
        rules.push({ n: `${si + 1}.${ri + 1}`, text });
      }
    });
    shown += rules.length;
    if (rules.length) sections.push({ id: sec.id, n: si + 1, title: sec.title, rules });
  });
  return { sections, label: query ? tpl(rules.search.countFiltered, { shown, total }) : tpl(rules.search.countTotal, { total }), empty: shown === 0 };
}

function RuleSection({ sec }: { sec: Section }) {
  const rRef = useRef<HTMLElement>(null);
  const rStyle = useReveal(rRef);
  return (
    <motion.section
      ref={rRef}
      style={rStyle}
      id={sec.id}
      className={`scroll-mt-24 rounded-[12px] bg-panel p-[clamp(20px,3vw,32px)] ${ring}`}
    >
      <h2 className={`${px} mt-0 mb-[18px] flex items-baseline gap-[14px] text-[clamp(22px,2.4vw,28px)] leading-[1.1] text-white`}>
        <span className={`${sk} text-[12px] text-dim`}>{rules.sectionPrefix}{sec.n}</span>
        <span>{sec.title}</span>
      </h2>
      <ol className="m-0 flex list-none flex-col p-0">
        {sec.rules.map((rule) => (
          <li
            key={rule.n}
            className="flex gap-4 border-t-[0.5px] border-line py-3 text-[15px] leading-[1.6] text-soft first:border-t-0 first:pt-0"
          >
            <span className="w-[34px] flex-none pt-[2px] font-[Tektur,sans-serif] text-[13px] font-medium text-dim">{rule.n}</span>
            <span>{rule.text}</span>
          </li>
        ))}
      </ol>
    </motion.section>
  );
}

export function Rules() {
  const [q, setQ] = useState("");
  const data = useMemo(() => filter(q), [q]);
  const r0 = useRise(0);
  const r1 = useRise(0.08);
  const r2 = useRise(0.16);
  const r3 = useRise(0.24);

  return (
    <>
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_55%_60%_at_72%_80%,rgba(208,214,224,0.08),rgba(208,214,224,0)_70%),linear-gradient(180deg,#08090a_0%,#0b0c0d_45%,#08090a_100%)] [--hp:clamp(64px,8vw,112px)] lt719:[--hp:40px]">
        <GridBg variant="hero" />
        <div
          className={`${wrap} relative z-[1] grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-end gap-[clamp(16px,3vw,32px)] pt-[clamp(112px,11vw,150px)] lt719:grid-cols-1 lt719:pt-[104px]`}
        >
          <div className="min-w-0 pb-[clamp(40px,6vw,80px)] lt719:pb-0">
            <motion.p {...r0} className={`${sk} m-0 text-[11px] text-muted`}>
              {rules.hero.eyebrow}
            </motion.p>
            <motion.h1 {...r1} className={`${px} mt-4 mb-0 text-[clamp(36px,5vw,68px)] leading-none text-white`}>
              {rules.hero.title}
              <br />
              <span className="text-muted">{rules.hero.titleMuted}</span>
            </motion.h1>
            <motion.p {...r2} className="mt-5 mb-0 max-w-[480px] text-[clamp(15px,1.4vw,17px)] leading-[1.6] text-muted">
              {rules.hero.description}
            </motion.p>
            <motion.div {...r3} className="mt-7">
              <div
                className={`relative box-content flex min-h-12 max-w-[460px] items-center gap-[10px] rounded-[10px] bg-panel px-[14px] ${ring} [transition:box-shadow_.2s_ease] focus-within:shadow-[inset_0_0_0_1px_rgb(208,214,224),0_0_0_4px_rgba(255,255,255,.06)]`}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
                  <circle cx="7" cy="7" r="5" stroke="#8a8f98" strokeWidth="1.5" />
                  <path d="m11 11 3.5 3.5" stroke="#8a8f98" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <input
                  id="rg-q"
                  type="search"
                  aria-label={rules.search.ariaLabel}
                  placeholder={rules.search.placeholder}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  autoComplete="off"
                  className="h-[46px] min-w-0 flex-1 border-0 bg-transparent px-[2px] py-px text-[15px] text-white outline-0 placeholder:text-muted placeholder:opacity-100"
                />
                <span className={`${vt} text-[12px] whitespace-nowrap text-muted`}>{data.label}</span>
              </div>
            </motion.div>
          </div>
          <div className="relative flex h-[clamp(300px,32vw,440px)] items-end justify-center lt719:h-[280px]" aria-hidden="true">
            <Floor
              rest="translateX(-50%)"
              className="absolute bottom-0 left-1/2 h-9 w-[70%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(208,214,224,.2),transparent)]"
            />
            <Sprite name={rules.hero.sprite} className="relative z-[2] h-[92%]" />
          </div>
        </div>
        <div aria-hidden="true" className="h-[clamp(24px,3vw,48px)]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-[calc(var(--hp)+clamp(120px,14vw,200px))] bg-[linear-gradient(180deg,rgba(8,9,10,0)_0%,rgba(8,9,10,.55)_45%,rgba(8,9,10,.9)_75%,#08090a_100%)]"
        />
      </section>

      <div
        className={`${wrap} relative flex flex-wrap items-start gap-[clamp(24px,4vw,56px)] pt-[clamp(8px,2vw,24px)] pb-[clamp(64px,8vw,112px)]`}
      >
        <nav
          aria-label={rules.toc.ariaLabel}
          className="flex max-w-[260px] flex-[1_1_220px] flex-col gap-[2px] lt862:grid lt862:max-w-none lt862:basis-full lt862:grid-cols-4 lt719:grid-cols-2"
        >
          <p className={`${sk} col-span-full mt-0 mr-0 mb-2 ml-3 text-[10px] text-muted`}>{rules.toc.heading}</p>
          {RULES.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="flex min-h-10 items-center gap-3 rounded-[8px] px-3 text-[14px] text-muted [transition:background_.2s_ease,color_.2s_ease] hover:bg-[rgba(255,255,255,.04)] hover:text-white"
            >
              <span className="w-[22px] font-[Tektur,sans-serif] text-[11px] font-semibold tracking-[.06em] text-dim">
                {rules.toc.numberPrefix}
                {i + 1}
              </span>
              {s.title}
            </a>
          ))}
        </nav>
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-3">
          {data.sections.map((sec) => (
            <RuleSection key={sec.id} sec={sec} />
          ))}
          {data.empty && (
            <div className={`rounded-[12px] p-10 text-center text-muted ${ring}`}>
              {rules.empty.before}{" "}
              <button
                type="button"
                onClick={() => setQ("")}
                className="cursor-pointer border-0 bg-transparent p-0 text-white underline"
              >
                {rules.empty.button}
              </button>
              {rules.empty.after}
            </div>
          )}
          <div
            className={`relative mt-3 flex flex-wrap items-center justify-between gap-5 overflow-hidden rounded-[12px] bg-panel p-[clamp(20px,3vw,32px)] ${ring}`}
          >
            <GridBg />
            <div className="relative min-w-0 flex-[1_1_300px]">
              <h2 className={`${px} m-0 text-[clamp(22px,2.4vw,28px)] leading-[1.1] text-white`}>{rules.cta.title}</h2>
              <p className="mt-2 mb-0 text-[15px] leading-[1.6] text-muted">{rules.cta.description}</p>
            </div>
            <McButton href={rules.cta.button.href}>
              <DiscordIcon />
              {rules.cta.button.label}
            </McButton>
          </div>
        </div>
      </div>
    </>
  );
}

