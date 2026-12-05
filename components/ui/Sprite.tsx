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

import { motion, useAnimationFrame, useMotionValue, useTransform, type MotionStyle, type MotionValue } from "framer-motion";
import { useClock } from "@/lib/anim";
import { sprites, type SpriteKey } from "@/configs/sprites";

type Props = {
  name: SpriteKey;
  className?: string;
  style?: MotionStyle;
  playing?: boolean;
  label?: string;
};

function position(ms: number, frames: number, duration: number) {
  const p = (((ms / 1000) % duration) + duration) % duration / duration;
  const k = Math.min(frames - 1, Math.floor(p * frames));
  return `${(k / (frames - 1)) * 100}% 0`;
}

function useSpriteTime(playing: boolean | undefined): MotionValue<number> {
  const { time, reduced } = useClock();
  const local = useMotionValue(0);
  useAnimationFrame((_, delta) => {
    if (playing && !reduced) local.set(local.get() + delta);
  });
  const shared = useTransform(time, (t) => (reduced ? 0 : t));
  return playing === undefined ? shared : local;
}

export function Sprite({ name, className, style, playing, label }: Props) {
  const s = sprites[name];
  const t = useSpriteTime(playing);
  const backgroundPosition = useTransform(t, (ms) => position(ms, s.frames, s.duration));
  return (
    <motion.div
      role={label ? "img" : undefined}
      aria-label={label}
      className={className}
      style={{
        backgroundImage: `url("${s.src}")`,
        backgroundRepeat: "no-repeat",
        backgroundSize: `${s.frames * 100}% 100%`,
        aspectRatio: `${s.w} / ${s.h}`,
        backgroundPosition,
        ...style,
      }}
    />
  );
}
