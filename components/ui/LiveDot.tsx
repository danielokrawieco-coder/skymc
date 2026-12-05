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

export function LiveDot({ size = 6, radius = 1, active = true }: { size?: number; radius?: number; active?: boolean }) {
  const p = useLoop(1.6);
  const boxShadow = useTrack(p, [0, 1], [0, 1], ease.out, -1, (v) =>
    v < 0 ? "none" : `0 0 0 ${8 * v}px rgba(39,166,68,${0.45 * (1 - v)})`,
  );
  return (
    <motion.span
      className={`inline-block shrink-0 ${active ? "bg-live" : "bg-dim"}`}
      style={{ width: size, height: size, borderRadius: radius, boxShadow: active ? boxShadow : "none" }}
    />
  );
}
