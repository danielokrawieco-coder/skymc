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

export const sprites = {
  hero: { src: "/sprites/hero.png", w: 583, h: 893, frames: 10, duration: 2.6 },
  miner: { src: "/sprites/miner.png", w: 295, h: 562, frames: 16, duration: 1.7 },
  mage: { src: "/sprites/mage.png", w: 285, h: 490, frames: 12, duration: 1.15 },
  pvp: { src: "/sprites/pvp.png", w: 338, h: 540, frames: 12, duration: 1.5 },
  waver: { src: "/sprites/waver.png", w: 349, h: 583, frames: 16, duration: 1.8 },
  rogue: { src: "/sprites/rogue.png", w: 319, h: 462, frames: 12, duration: 1.3 },
  reader: { src: "/sprites/reader.png", w: 350, h: 470, frames: 20, duration: 3.4 },
} as const;

export type SpriteKey = keyof typeof sprites;
