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

import { links } from "@/configs/links";

export const discord = {
  title: "Gramy razem.",
  titleMuted: "Dołącz do nas.",
  description:
    "Na Discordzie ogłaszamy eventy, zbieramy pomysły na aktualizacje i pomagamy nowym graczom. Tam też zgłosisz błąd lub gracza łamiącego regulamin.",
  button: { label: "Dołącz do Discorda", href: links.discord },
  secondary: { label: "Przeczytaj regulamin", href: links.rules, arrow: "→" },
  bubble: "Hej! Wbijasz dziś na serwer?",
  sprite: "waver",
} as const;
