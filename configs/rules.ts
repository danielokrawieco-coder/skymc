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
import type { SpriteKey } from "@/configs/sprites";

export type RuleSection = { id: string; title: string; rules: string[] };

export const rules = {
  hero: {
    eyebrow: "REGULAMIN SERWERA",
    title: "Zasady gry na Safe Code.",
    titleMuted: "Krótko i po ludzku.",
    description: "Grając na serwerze akceptujesz poniższe zasady. Dzięki nim każdy ma równe szanse, a społeczność pozostaje przyjazna.",
    sprite: "reader" as SpriteKey,
  },
  search: {
    ariaLabel: "Szukaj w regulaminie",
    placeholder: "np. cheaty, handel, ban",
    countTotal: "{total} zasad",
    countFiltered: "{shown} / {total}",
  },
  toc: {
    ariaLabel: "Spis treści",
    heading: "SPIS TREŚCI",
    numberPrefix: "§",
  },
  sectionPrefix: "§",
  empty: {
    before: "Nic nie znaleźliśmy. Spróbuj innego słowa albo",
    button: "wyczyść wyszukiwanie",
    after: ".",
  },
  cta: {
    title: "Masz pytanie do regulaminu?",
    description: "Zapytaj administrację na Discordzie. Tam też odwołasz się od kary.",
    button: { label: "Napisz na Discordzie", href: links.discord },
  },
  sections: [
    {
      id: "ogolne",
      title: "Postanowienia ogólne",
      rules: [
        "Regulamin obowiązuje we wszystkich trybach serwera Safe Code oraz na naszym Discordzie i forum.",
        "Wejście na serwer oznacza akceptację regulaminu. Nieznajomość zasad nie zwalnia z ich przestrzegania.",
        "Administracja może zmienić regulamin. O każdej zmianie informujemy na Discordzie z wyprzedzeniem.",
        "W sytuacjach nieopisanych w regulaminie decyzję podejmuje administracja, kierując się zdrowym rozsądkiem.",
      ],
    },
    {
      id: "czat",
      title: "Czat i zachowanie",
      rules: [
        "Szanuj innych graczy. Obrażanie, groźby, dyskryminacja i nękanie są zakazane.",
        "Nie spamuj, nie flooduj i nie pisz całych wiadomości wielkimi literami.",
        "Zakazana jest reklama innych serwerów, stron i usług.",
        "Nie podszywaj się pod administrację ani innych graczy.",
        "Nie udostępniaj cudzych danych osobowych, zdjęć ani prywatnych rozmów.",
      ],
    },
    {
      id: "fair",
      title: "Uczciwa gra",
      rules: [
        "Zakazane są cheaty i modyfikacje dające przewagę, np. X-ray, KillAura, Fly, Reach czy AutoClicker.",
        "Makra i skrypty automatyzujące grę są zakazane, także te uruchamiane poza Minecraftem.",
        "Znaleziony błąd zgłoś administracji. Celowe wykorzystywanie błędów (np. duplikacja przedmiotów) karzemy.",
        "Lista dozwolonych modyfikacji: [LISTA DOZWOLONYCH MODÓW].",
      ],
    },
    {
      id: "teren",
      title: "Budowanie i teren",
      rules: [
        "Na Survivalu i SkyBlocku nie niszcz ani nie okradaj cudzych budowli (griefing).",
        "Na Anarchii nie ma ochrony terenu. Wszystko, co zbudujesz, może zostać zniszczone.",
        "Zakazane są budowle obraźliwe oraz konstrukcje celowo obciążające serwer (tzw. lag machines).",
        "Działki nieaktywne przez [LICZBA DNI] dni mogą zostać usunięte.",
      ],
    },
    {
      id: "handel",
      title: "Handel i ekonomia",
      rules: [
        "Oszukiwanie przy wymianach (scam) jest zakazane. Umawiaj się jasno i korzystaj z /trade.",
        "Zakazany jest handel przedmiotami, walutą i kontami za prawdziwe pieniądze.",
        "Przedmioty utracone przez własną nieuwagę nie są zwracane.",
      ],
    },
    {
      id: "konto",
      title: "Konto i bezpieczeństwo",
      rules: [
        "Odpowiadasz za wszystko, co dzieje się na Twoim koncie. Nie udostępniaj hasła nikomu.",
        "Administracja nigdy nie poprosi Cię o hasło.",
        "Zakazane jest używanie wielu kont do zdobywania nagród lub obchodzenia kar.",
      ],
    },
    {
      id: "kary",
      title: "Kary i odwołania",
      rules: [
        "Za łamanie zasad grozi ostrzeżenie, wyciszenie, ban czasowy lub ban permanentny, zależnie od wagi przewinienia.",
        "Obchodzenie kary (np. z innego konta) wydłuża ją lub zamienia na permanentną.",
        "Od kary możesz się odwołać na Discordzie w ciągu [LICZBA DNI] dni.",
      ],
    },
    {
      id: "sklep",
      title: "Sklep i płatności",
      rules: [
        "Zakupy w sklepie są dobrowolne i wspierają utrzymanie serwera.",
        "Rangi i przedmioty ze sklepu nie dają przewagi w walce. Safe Code jest serwerem bez pay-to-win.",
        "Zasady zwrotów i reklamacji: [POLITYKA ZWROTÓW]. Sprzedawcą jest [DANE FIRMY].",
      ],
    },
  ] as RuleSection[],
};
