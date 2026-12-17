export const STORAGE_KEYS = {
  notes: "quickwrite.notes.v1",
  legacyNotes: "notes",
  welcomeSeen: "status",
};

export function createId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be unavailable (private mode, quota exceeded).
  }
}

function normalizeNotes(notes) {
  if (!Array.isArray(notes)) return [];
  const result = [];
  for (const entry of notes) {
    if (typeof entry === "string") {
      const content = entry.trim();
      if (content) {
        result.push({ id: createId(), content, createdAt: Date.now() });
      }
    } else if (entry && typeof entry === "object" && typeof entry.content === "string") {
      const content = entry.content.trim();
      if (content) {
        result.push({
          id: typeof entry.id === "string" ? entry.id : createId(),
          content,
          createdAt: typeof entry.createdAt === "number" ? entry.createdAt : Date.now(),
          ...(typeof entry.updatedAt === "number" ? { updatedAt: entry.updatedAt } : {}),
        });
      }
    }
  }
  return result;
}

export function loadNotes() {
  const stored = readJson(STORAGE_KEYS.notes, null);
  if (stored !== null) {
    return normalizeNotes(stored);
  }
  // One-time migration from the pre-refactor string-array format.
  const legacy = readJson(STORAGE_KEYS.legacyNotes, null);
  const migrated = normalizeNotes(legacy);
  if (migrated.length > 0) {
    writeJson(STORAGE_KEYS.notes, migrated);
    localStorage.removeItem(STORAGE_KEYS.legacyNotes);
  }
  return migrated;
}

export function saveNotes(notes) {
  writeJson(STORAGE_KEYS.notes, notes);
}
