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

import { useCallback, useEffect, useRef, useState } from "react";
import { brand } from "@/configs/brand";
import { status, statusUrl } from "@/configs/status";

const IP = brand.ip;
const GLYPHS = brand.copy.glyphs;

export type ServerStatus = { online: number; max: number; isOnline: boolean; delta: number; tick: number };

const OFFLINE = { online: 0, max: 0, isOnline: false };

function count(v: unknown) {
  return typeof v === "number" && Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
}

async function fetchStatus(signal: AbortSignal) {
  try {
    const res = await fetch(statusUrl(), { signal, headers: { Accept: "application/json" } });
    if (!res.ok) return OFFLINE;
    const data: unknown = await res.json();
    if (!data || typeof data !== "object") return OFFLINE;
    const d = data as Record<string, unknown>;
    if (d.online !== true) return OFFLINE;
    return { online: count(d.onlinePlayers), max: count(d.maxPlayers), isOnline: true };
  } catch {
    return OFFLINE;
  }
}

export function useServerStatus(): ServerStatus {
  const [state, setState] = useState<ServerStatus>({ ...OFFLINE, delta: 0, tick: 0 });
  useEffect(() => {
    let alive = true;
    let loaded = false;
    let ctrl: AbortController | undefined;
    const load = async () => {
      ctrl?.abort();
      const current = new AbortController();
      ctrl = current;
      const timer = setTimeout(() => current.abort(), status.timeoutMs);
      const next = await fetchStatus(current.signal);
      clearTimeout(timer);
      if (!alive || ctrl !== current) return;
      const first = !loaded;
      loaded = true;
      setState((prev) => ({
        ...next,
        delta: first ? 0 : next.online - prev.online,
        tick: prev.tick + 1,
      }));
    };
    load();
    const iv = setInterval(load, status.refreshMs);
    return () => {
      alive = false;
      clearInterval(iv);
      ctrl?.abort();
    };
  }, []);
  return state;
}

export function useCopyIp() {
  const [copied, setCopied] = useState(false);
  const [shown, setShown] = useState<string | null>(null);
  const [nonce, setNonce] = useState(0);
  const scramble = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(
    () => () => {
      clearInterval(scramble.current);
      clearTimeout(reset.current);
    },
    [],
  );

  const copy = useCallback(() => {
    try {
      if (navigator.clipboard) navigator.clipboard.writeText(IP).catch(() => {});
    } catch {}
    clearTimeout(reset.current);
    clearInterval(scramble.current);
    setCopied(true);
    setNonce((n) => n + 1);
    let frame = 0;
    const total = brand.copy.scrambleFrames;
    scramble.current = setInterval(() => {
      frame++;
      const keep = Math.floor((IP.length * frame) / total);
      let s = "";
      for (let i = 0; i < IP.length; i++) {
        s += i < keep || IP[i] === "." ? IP[i] : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      if (frame >= total) {
        clearInterval(scramble.current);
        setShown(null);
      } else {
        setShown(s);
      }
    }, brand.copy.scrambleStepMs);
    reset.current = setTimeout(() => setCopied(false), brand.copy.resetMs);
  }, []);

  return { copied, shown: shown ?? IP, nonce, copy };
}
