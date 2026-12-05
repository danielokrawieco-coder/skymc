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
import { ease, useLoop, useTrack } from "@/lib/anim";

const TIMES = [0, 0.7, 1];
const VALUES = [-120, -120, 260];

export function Shine({ width, alpha, delay = 0 }: { width: string; alpha: number; delay?: number }) {
  const p = useLoop(4.5, delay);
  const transform = useTrack(p, TIMES, VALUES, ease.inOut, Number.NaN, (v) =>
    Number.isNaN(v) ? "none" : `translateX(${v}%) skewX(-20deg)`,
  );
  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none absolute top-0 bottom-0 left-0"
      style={{
        width,
        background: `linear-gradient(90deg,transparent,rgba(255,255,255,${alpha}),transparent)`,
        transform,
      }}
    />
  );
}
