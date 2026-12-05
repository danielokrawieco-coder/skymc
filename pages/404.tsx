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

import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Floor, Float } from "@/components/home/Hero";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { GridBg, McButton } from "@/components/ui/McButton";
import { notFound } from "@/configs/notFound";
import { ClockProvider, useRise } from "@/lib/anim";
import { page, px, sk, wrap } from "@/lib/cls";
import { useCopyIp, useServerStatus } from "@/lib/hooks";

function Content() {
  const r0 = useRise(0);
  const r1 = useRise(0.08);
  const r2 = useRise(0.16);
  const r3 = useRise(0.24);

  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_55%_60%_at_72%_80%,rgba(208,214,224,0.08),rgba(208,214,224,0)_70%),linear-gradient(180deg,#08090a_0%,#0b0c0d_45%,#08090a_100%)] [--hp:clamp(64px,8vw,112px)] lt1080:[--hp:40px]">
      <GridBg variant="hero" />
      <div
        className={`${wrap} relative z-[1] grid grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-end gap-[clamp(16px,3vw,32px)] pt-[clamp(112px,11vw,160px)] lt1080:grid-cols-1 lt1080:pt-[104px]`}
      >
        <div className="min-w-0 pb-[clamp(48px,7vw,104px)] lt1080:pb-0">
          <motion.p {...r0} className={`${sk} m-0 text-[11px] text-muted`}>
            {notFound.eyebrow}
          </motion.p>
          <motion.h1
            {...r1}
            className={`${px} mt-4 mb-0 text-[clamp(36px,5.1vw,74px)] leading-none text-white lt719:text-[clamp(34px,10vw,46px)]`}
          >
            {notFound.title}
            <br />
            <span className="text-muted">{notFound.titleMuted}</span>
          </motion.h1>
          <motion.p
            {...r2}
            className="mt-6 mb-0 max-w-[470px] text-[clamp(15px,1.4vw,18px)] leading-[1.55] tracking-[-0.011em] text-muted"
          >
            {notFound.description}
          </motion.p>
          <motion.div {...r3} className="mt-[clamp(24px,3vw,36px)] flex flex-wrap items-center gap-3">
            <McButton href={notFound.primary.href}>{notFound.primary.label}</McButton>
            <Link
              href={notFound.secondary.href}
              className="group inline-flex min-h-11 items-center gap-2 text-[14px] text-soft no-underline [transition:color_.2s_ease] hover:text-white hover:underline hover:decoration-dim hover:underline-offset-[5px]"
            >
              {notFound.secondary.label}{" "}
              <span aria-hidden="true" className="text-dim [transition:color_.2s_ease] group-hover:text-white">
                {notFound.secondary.arrow}
              </span>
            </Link>
          </motion.div>
        </div>

        <div className="relative h-[clamp(380px,45vw,620px)] min-w-0 lt1080:flex lt1080:h-auto lt1080:flex-col lt1080:items-center lt1080:pt-2">
          <Floor
            rest="none"
            className="absolute bottom-0 left-[46%] h-10 w-[70%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(208,214,224,.22),transparent)] lt1080:top-[310px] lt1080:bottom-auto lt1080:left-1/2 lt1080:w-[70%]"
          />
          <Float className="absolute bottom-[4px] left-0 h-[84%] lt1080:relative lt1080:right-auto lt1080:bottom-auto lt1080:flex lt1080:h-[340px] lt1080:w-full lt1080:justify-center">
            <Image
              src={notFound.render.src}
              width={notFound.render.width}
              height={notFound.render.height}
              alt={notFound.render.alt}
              priority
              quality={90}
              sizes="(max-width: 1080px) 340px, 560px"
              className="h-full w-auto max-w-none select-none"
              draggable={false}
            />
          </Float>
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

export default function NotFoundPage() {
  const status = useServerStatus();
  const ip = useCopyIp();
  return (
    <ClockProvider>
      <Head>
        <title>{notFound.metaTitle}</title>
      </Head>
      <div className={page}>
        <Nav current="" online={status.online} live={status.isOnline} />
        <main>
          <Content />
        </main>
        <Footer watermark="fade" shown={ip.shown} copied={ip.copied} onCopy={ip.copy} />
      </div>
    </ClockProvider>
  );
}
