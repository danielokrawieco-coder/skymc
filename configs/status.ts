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

export const status = {
  apiUrl: "https://mc-api.io/server",
  edition: "JAVA" as "JAVA" | "BEDROCK",
  host: "hypixel.net",
  port: null as number | null,
  refreshMs: 60000,
  timeoutMs: 8000,
};

export function statusUrl() {
  const base = `${status.apiUrl}/${status.edition}/${encodeURIComponent(status.host)}`;
  return status.port ? `${base}/${status.port}` : base;
}
