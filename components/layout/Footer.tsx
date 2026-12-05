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

import Link from "next/link";
import { LiveDot } from "@/components/ui/LiveDot";
import { brand } from "@/configs/brand";
import { footer } from "@/configs/footer";
import { pxc, ring, ringHover, sk, vt, wrap } from "@/lib/cls";
import { tpl } from "@/lib/data";

const colLink = "-my-[2px] w-fit py-[2px] text-muted [transition:color_.2s_ease] hover:text-white";

export function Footer({
  watermark = "fade",
  shown,
  copied,
  onCopy,
}: {
  watermark?: "fade" | "clip";
  shown: string;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <footer className="relative overflow-hidden border-t-[0.5px] border-line bg-[linear-gradient(180deg,#08090a,#0b0c0d)]">
      <div className={`${wrap} grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-12 pt-[72px] pb-12 lt820:grid-cols-1`}>
        <div className="flex flex-col items-start gap-4">
          <div className={`${pxc("font-semibold")} flex items-center gap-[10px] text-[20px] text-white`}>{brand.name}</div>
          <p className="m-0 max-w-[320px] text-[14px] leading-[1.6] text-muted">{footer.disclaimer}</p>
          <button
            type="button"
            onClick={onCopy}
            aria-label={tpl(brand.copyAriaLabel)}
            className={`inline-flex min-h-10 cursor-pointer items-center gap-[10px] rounded-[8px] border-0 bg-panel px-3 text-inherit ${ring} ${ringHover} [transition:box-shadow_.2s_ease]`}
          >
            <LiveDot />
            <span className={`${vt} text-[13px] text-white`}>{shown}</span>
            <span className={`${sk} text-[9px] text-muted`}>{copied ? footer.ipCopy.copiedLabel : footer.ipCopy.copyLabel}</span>
          </button>
        </div>
        <div className="grid grid-cols-3 gap-8 lt820:grid-cols-2">
          {footer.columns.map((c) => (
            <div key={c.heading} className="flex flex-col gap-3 text-[14px]">
              <span className={`${sk} mb-1 text-[10px] text-white`}>{c.heading}</span>
              {c.links.map((l) => (
                <Link key={l.label} href={l.href} className={colLink}>
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
      {watermark === "fade" ? (
        <div
          aria-hidden="true"
          className="pointer-events-none relative mt-2 text-center leading-[.78] select-none [mask-image:linear-gradient(180deg,#000_20%,transparent_95%)]"
        >
          <span
            className={`${pxc("font-extrabold", "tracking-[-0.03em]")} block bg-[linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,0))] bg-clip-text text-[clamp(64px,17vw,250px)] whitespace-nowrap text-transparent [-webkit-text-stroke:1px_#2a2c31]`}
          >
            {footer.watermark}
          </span>
        </div>
      ) : (
        <div aria-hidden="true" className="pointer-events-none relative mt-2 overflow-hidden text-center leading-0 select-none">
          <span
            className={`${pxc("font-extrabold", "tracking-[-0.03em]")} block bg-[linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.015))] bg-clip-text text-[clamp(64px,17vw,250px)] leading-[.72] whitespace-nowrap text-transparent [-webkit-text-stroke:1px_#2f3237]`}
          >
            {footer.watermark}
          </span>
        </div>
      )}
    </footer>
  );
}
