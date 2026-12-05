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

export function pxc(weight = "font-medium", tracking = "tracking-[-0.02em]") {
  return `font-tektur ${weight} ${tracking} antialiased [&>span]:font-normal`;
}
export const px = pxc();
export function vtc(tracking = "tracking-normal") {
  return `font-tektur font-medium ${tracking} tabular-nums`;
}
export const vt = vtc();
export const sk = "font-tektur font-semibold tracking-[.09em] uppercase";
export const wrap = "mx-auto box-border max-w-[1200px] px-[clamp(16px,3vw,24px)]";
export const ring = "shadow-[inset_0_0_0_1px_rgb(35,37,42)]";
export const ringHover = "hover:shadow-[inset_0_0_0_1px_rgb(98,102,109)]";
export const page =
  "min-h-screen overflow-x-clip bg-ink font-inter text-[16px] leading-[1.5] text-soft [font-feature-settings:'cv01'_on,'ss03'_on,'zero'_on]";
