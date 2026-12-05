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

export const notFound = {
  metaTitle: "Nie znaleziono — Safe Code",
  eyebrow: "BŁĄD 404",
  title: "Zabłądziłeś poza mapę.",
  titleMuted: "Tu nic nie ma.",
  description: "Strona, której szukasz, nie istnieje albo została przeniesiona. Wróć na spawn i wybierz tryb, w który chcesz zagrać.",
  primary: { label: "Wróć na spawn", href: links.home },
  secondary: { label: "Zobacz tryby gry", href: links.modes, arrow: "→" },
  render: {
    src: "/sprites/notfound.png",
    width: 1795,
    height: 1985,
    alt: "Zdezorientowany odkrywca opiera się o kamienny blok z napisem 404",
  },
} as const;
