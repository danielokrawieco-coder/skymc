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

export const nav = {
  ariaLabel: "Główna nawigacja",
  logoHref: links.home,
  items: [
    { label: "Tryby", href: links.modes },
    { label: "Jak dołączyć", href: links.join },
    { label: "Regulamin", href: links.rules },
    { label: "Discord", href: links.discord },
  ],
  onlineSuffix: "online",
  drawerOnlineSuffix: "graczy online",
  shop: { label: "Sklep", href: links.shop },
  menuOpenLabel: "Otwórz menu",
  menuCloseLabel: "Zamknij menu",
  drawerArrow: "→",
} as const;
