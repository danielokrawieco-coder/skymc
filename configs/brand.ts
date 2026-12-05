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

export const brand = {
  name: "Safe Code",
  lang: "pl",
  ip: "graj.safecode.pl",
  accent: "#ffffff",
  copyAriaLabel: "Skopiuj adres serwera {ip}",
  copy: {
    glyphs: "ABCDEFGHJKLMNPRSTUWXYZ0123456789#$%&",
    scrambleFrames: 14,
    scrambleStepMs: 35,
    resetMs: 2000,
  },
  meta: {
    homeTitle: "Safe Code — serwer Minecraft",
    rulesTitle: "Regulamin — Safe Code",
  },
} as const;
