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

import { createContext, useContext, useMemo, type ReactNode, type RefObject } from "react";
import {
  cubicBezier,
  interpolate,
  useReducedMotion,
  useScroll,
  useTime,
  useTransform,
  type MotionValue,
} from "framer-motion";

export const ease = {
  css: cubicBezier(0.25, 0.1, 0.25, 1),
  inOut: cubicBezier(0.42, 0, 0.58, 1),
  out: cubicBezier(0, 0, 0.58, 1),
  sc: cubicBezier(0.2, 0.7, 0.2, 1),
  linear: (v: number) => v,
};

export const bezier = {
  sc: [0.2, 0.7, 0.2, 1] as [number, number, number, number],
  nf: [0.16, 1, 0.3, 1] as [number, number, number, number],
  menu: [0.7, 0, 0.2, 1] as [number, number, number, number],
  burst: [0.15, 0.7, 0.3, 1] as [number, number, number, number],
  css: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
};

type Clock = { time: MotionValue<number>; reduced: boolean };

const ClockContext = createContext<Clock | null>(null);

export function ClockProvider({ children }: { children: ReactNode }) {
  const time = useTime();
  const reduced = useReducedMotion() ?? false;
  const value = useMemo(() => ({ time, reduced }), [time, reduced]);
  return <ClockContext.Provider value={value}>{children}</ClockContext.Provider>;
}

export function useClock() {
  const clock = useContext(ClockContext);
  if (!clock) throw new Error("ClockProvider missing");
  return clock;
}

export function useLoop(duration: number, delay = 0) {
  const { time, reduced } = useClock();
  return useTransform(time, (t) => {
    if (reduced) return -1;
    const s = t / 1000 - delay;
    if (s < 0 && delay > 0) return -1;
    return (((s % duration) + duration) % duration) / duration;
  });
}

export function useTrack<T extends number | string>(
  progress: MotionValue<number>,
  times: number[],
  values: number[],
  easing: (v: number) => number,
  rest: number,
  map?: (v: number) => T,
) {
  const fn = useMemo(() => interpolate(times, values, { ease: easing, clamp: true }), [times, values, easing]);
  return useTransform(progress, (p) => {
    const v = p < 0 ? rest : fn(p);
    return (map ? map(v) : v) as T;
  });
}

export function useReveal(ref: RefObject<HTMLElement | null>) {
  const { reduced } = useClock();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const opacity = useTransform(scrollYProgress, (p) => (reduced ? 1 : Math.min(1, Math.max(0, p / 0.22))));
  const y = useTransform(scrollYProgress, (p) => (reduced ? 0 : 14 - 14 * Math.min(1, Math.max(0, p / 0.22))));
  return { opacity, y };
}

export function useRise(delay = 0) {
  const { reduced } = useClock();
  return {
    initial: reduced ? false : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: bezier.sc, delay },
  } as const;
}
