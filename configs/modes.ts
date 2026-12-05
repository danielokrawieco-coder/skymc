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

import type { SpriteKey } from "@/configs/sprites";

export type ModeItem = {
  name: string;
  tag: string;
  online: number;
  sprite: SpriteKey;
  alt: string;
  description: string;
  chips: string[];
  href: string;
};

export const modes = {
  eyebrow: "TRYBY GRY",
  title: "Cztery serwery,",
  titleMuted: "jedno konto",
  description: {
    before: "Między trybami przełączasz się komendą",
    command: "/serwer",
    after: "bez wychodzenia z gry.",
  },
  cardArrow: "→",
  items: [
    {
      name: "Survival",
      tag: "SURVIVAL",
      online: 0,
      sprite: "miner",
      alt: "Górnik w kasku rozbija kilofem blok kamienia",
      description: "Klasyczna rozgrywka z działkami, sklepem graczy i sezonową mapą.",
      chips: ["Działki", "Ekonomia", "Questy"],
      href: "#",
    },
    {
      name: "SkyBlock",
      tag: "SKYBLOCK",
      online: 0,
      sprite: "mage",
      alt: "Mag w białej szacie idzie z kosturem",
      description: "Zaczynasz na małej wyspie i rozbudowujesz ją razem z drużyną.",
      chips: ["Wyspy", "Generatory", "Ranking"],
      href: "#",
    },
    {
      name: "PvP Arena",
      tag: "PVP",
      online: 0,
      sprite: "pvp",
      alt: "Rycerz zadaje cios mieczem",
      description: "Pojedynki 1v1 i drużynowe z rankingiem ELO i cotygodniowymi turniejami.",
      chips: ["1v1", "2v2", "Turnieje"],
      href: "#",
    },
    {
      name: "Anarchia",
      tag: "ANARCHIA",
      online: 0,
      sprite: "rogue",
      alt: "Zamaskowana postać atakuje dwoma sztyletami",
      description: "Mapa bez resetów i bez ochrony terenu. Działa tylko antycheat.",
      chips: ["Bez resetów", "Bez działek"],
      href: "#",
    },
  ] as ModeItem[],
};
