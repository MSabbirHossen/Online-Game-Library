import { useCallback, useSyncExternalStore } from "react";
import { getGame } from "../lib/games";

const KEY = "gamehub:shelf";
const listeners = new Set();
let memory = "[]"; // used when storage is blocked, e.g. strict private browsing

const read = () => {
  try {
    return localStorage.getItem(KEY) ?? "[]";
  } catch {
    return memory;
  }
};

const write = (ids) => {
  memory = JSON.stringify(ids);
  try {
    localStorage.setItem(KEY, memory);
  } catch {
    // Kept in memory for this visit.
  }
  listeners.forEach((listener) => listener());
};

const subscribe = (listener) => {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
};

const parse = (raw) => {
  try {
    const ids = JSON.parse(raw);
    return Array.isArray(ids) ? ids.filter((id) => getGame(id)) : [];
  } catch {
    return [];
  }
};

export function useShelf() {
  const ids = parse(useSyncExternalStore(subscribe, read));
  const toggle = useCallback((id) => {
    const current = parse(read());
    const saved = current.includes(id);
    write(saved ? current.filter((other) => other !== id) : [...current, id]);
    return !saved;
  }, []);
  return { ids, toggle };
}
