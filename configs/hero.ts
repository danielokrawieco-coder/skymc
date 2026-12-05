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

export const hero = {
  badge: {
    tag: "NOWE",
    text: "Nowy sezon Survival już trwa",
  },
  title: "Wejdź na Safe Code.",
  titleMuted: "Zostań na dłużej.",
  description: "Survival, SkyBlock, PvP i Anarchia na jednym serwerze. Bez pay-to-win, z aktywną administracją i ekonomią, która ma sens.",
  ipCopy: {
    caret: "_",
    copyLabel: "KOPIUJ IP",
    copiedLabel: "GOTOWE",
  },
  render: {
    sprite: "hero",
    alt: "Rycerz w białej zbroi z mieczem i tarczą",
  },
  status: {
    title: "Serwer online",
    titleOffline: "Serwer offline",
    slotsPrefix: "/",
    deltaUp: "▲ +",
    deltaDown: "▼ ",
  },
} as const;
