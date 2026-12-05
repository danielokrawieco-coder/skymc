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
import { bezier } from "@/lib/anim";
import { fmt } from "@/lib/data";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

export function NumberFlow({ value }: { value: number }) {
  return (
    <span className="inline-flex items-start leading-none tabular-nums">
      {fmt(value)
        .split("")
        .map((ch, i) =>
          /\d/.test(ch) ? (
            <span key={i} className="relative inline-block h-[1em] overflow-hidden">
              <motion.span
                className="flex flex-col"
                initial={false}
                animate={{ y: `${-Number(ch) * 10}%` }}
                transition={{ duration: 0.9, ease: bezier.nf }}
              >
                {DIGITS.map((d) => (
                  <span key={d} className="block h-[1em] text-center leading-none">
                    {d}
                  </span>
                ))}
              </motion.span>
            </span>
          ) : (
            <span key={i} className="inline-block w-[.28em]" />
          ),
        )}
    </span>
  );
}
