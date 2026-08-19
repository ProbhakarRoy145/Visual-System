import type { Edge, Node } from "@xyflow/react";

export type SavedArchitecture = {
  name: string;
  savedAt: number;
  nodes: Node[];
  edges: Edge[];
};

const STORAGE_PREFIX = "systemslab:playground:";

export function saveArchitecture(name: string, nodes: Node[], edges: Edge[]) {
  const record: SavedArchitecture = { name, savedAt: Date.now(), nodes, edges };
  window.localStorage.setItem(STORAGE_PREFIX + name, JSON.stringify(record));
}

export function loadArchitecture(name: string): SavedArchitecture | null {
  const raw = window.localStorage.getItem(STORAGE_PREFIX + name);
  return raw ? (JSON.parse(raw) as SavedArchitecture) : null;
}

export function deleteArchitecture(name: string) {
  window.localStorage.removeItem(STORAGE_PREFIX + name);
}

export function listArchitectures(): SavedArchitecture[] {
  const records: SavedArchitecture[] = [];
  for (let index = 0; index < window.localStorage.length; index += 1) {
    const key = window.localStorage.key(index);
    if (!key?.startsWith(STORAGE_PREFIX)) continue;
    const raw = window.localStorage.getItem(key);
    if (!raw) continue;
    records.push(JSON.parse(raw) as SavedArchitecture);
  }
  return records.sort((a, b) => b.savedAt - a.savedAt);
}
