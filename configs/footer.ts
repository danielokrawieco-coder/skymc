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

export const footer = {
  disclaimer: "Nie jesteśmy powiązani z Mojang AB ani Microsoft. Minecraft jest znakiem towarowym Mojang AB.",
  ipCopy: {
    copyLabel: "KOPIUJ",
    copiedLabel: "SKOPIOWANO",
  },
  columns: [
    {
      heading: "Serwer",
      links: [
        { label: "Tryby", href: links.modes },
        { label: "Jak dołączyć", href: links.join },
        { label: "Sklep", href: links.shop },
        { label: "Ranking", href: links.ranking },
      ],
    },
    {
      heading: "Społeczność",
      links: [
        { label: "Discord", href: links.discord },
        { label: "Forum", href: links.forum },
        { label: "TikTok", href: links.tiktok },
      ],
    },
    {
      heading: "Pomoc",
      links: [
        { label: "Regulamin", href: links.rules },
        { label: "Polityka prywatności", href: links.privacy },
        { label: "Kontakt", href: links.contact },
      ],
    },
  ],
  watermark: "SAFE CODE",
} as const;
