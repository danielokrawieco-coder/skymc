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

import { brand } from "@/configs/brand";

export function fmt(n: number) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export function tpl(text: string, vars: Record<string, string | number> = {}) {
  const all: Record<string, string | number> = { ip: brand.ip, name: brand.name, ...vars };
  return text.replace(/\{(\w+)\}/g, (m, k) => (k in all ? String(all[k]) : m));
}
