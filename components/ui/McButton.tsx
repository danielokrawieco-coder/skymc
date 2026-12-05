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

import type { ReactNode } from "react";
import { Shine } from "@/components/ui/Shine";
import { sk } from "@/lib/cls";

export function McButton({
  href,
  children,
  small,
}: {
  href: string;
  children: ReactNode;
  small?: boolean;
}) {
  return (
    <a
      href={href}
      className={`${sk} relative box-content inline-flex items-center gap-[10px] overflow-hidden rounded-[4px] bg-white px-5 pb-[2px] !text-ink no-underline [transition:transform_.08s_ease,box-shadow_.08s_ease,background_.2s_ease] shadow-[inset_0_-4px_0_rgba(0,0,0,.25),inset_0_2px_0_rgba(255,255,255,.9),inset_2px_0_0_rgba(255,255,255,.5),inset_-2px_0_0_rgba(0,0,0,.08),0_3px_0_#000,0_10px_24px_rgba(0,0,0,.45)] hover:bg-[#eef0f3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:[transform:translateY(3px)] active:shadow-[inset_0_-1px_0_rgba(0,0,0,.25),inset_0_2px_0_rgba(255,255,255,.7),0_0_0_#000,0_4px_12px_rgba(0,0,0,.4)] ${small ? "min-h-[44px] text-[12px]" : "min-h-[48px] text-[13px]"}`}
    >
      {children}
      <Shine width="28%" alpha={0.95} delay={1.2} />
    </a>
  );
}

export function DiscordIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 8 8" aria-hidden="true" shapeRendering="crispEdges">
      <path d="M0 1h1v-1h6v1h1v4h-1v1h-3v1h-1v1h-1v-2h-1v-1h-1z" fill="#08090a" />
      <rect x="2" y="2" width="1" height="2" fill="#ffffff" />
      <rect x="5" y="2" width="1" height="2" fill="#ffffff" />
    </svg>
  );
}

export function GridBg({ variant = "default" }: { variant?: "default" | "hero" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] bg-size-[48px_48px] ${
        variant === "hero"
          ? "bg-position-[calc(50%_-_24px)_calc(100%_-_var(--hp))] [mask-image:radial-gradient(ellipse_75%_80%_at_72%_82%,#000_25%,transparent_78%)] lt719:[mask-image:radial-gradient(ellipse_100%_55%_at_50%_100%,#000_25%,transparent_78%)]"
          : "[mask-image:radial-gradient(ellipse_70%_60%_at_65%_45%,#000_30%,transparent_75%)]"
      }`}
    />
  );
}
