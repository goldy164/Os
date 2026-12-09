import {ZosNote, ZosSettings} from '../types/zos';

const DB_NAME = 'zos_system_db';
const DB_VERSION = 1;
const STORE_NOTES = 'notes';
const STORE_PREFS = 'preferences';

const LS_SETTINGS_KEY = 'zos_settings_v2';
const DB_SETTINGS_KEY = 'settings_v2';
const LS_NOTES_KEY = 'zos_notes_v1';
const LS_BROWSER_HISTORY_KEY = 'zos_browser_history_v1';

export const DEFAULT_SETTINGS: ZosSettings = {
  theme: 'dark',
  wallpaper: 'xznos',
  customWallpaperDataUrl: null,
  secretWallpaperUnlocked: false,
};

const VALID_WALLPAPERS = new Set(['xznos', 'oneui', 'aurora', 'sunset', 'vice', 'custom']);

function normalizeWallpaper(
  raw?: string,
  customUrl?: string | null,
  secretUnlocked?: boolean,
): ZosSettings['wallpaper'] {
  if (raw === 'custom' && !customUrl) {
    return 'xznos';
  }
  if (raw === 'vice' && !secretUnlocked) {
    return 'xznos';
  }
  if (raw && VALID_WALLPAPERS.has(raw)) {
    return raw as ZosSettings['wallpaper'];
  }
  return 'xznos';
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB is unavailable'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NOTES)) {
        db.createObjectStore(STORE_NOTES, {keyPath: 'id'});
      }
      if (!db.objectStoreNames.contains(STORE_PREFS)) {
        db.createObjectStore(STORE_PREFS);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Failed to open IndexedDB'));
  });
}

export async function loadSettings(): Promise<ZosSettings> {
  try {
    const db = await openDatabase();
    const result = await new Promise<ZosSettings | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_PREFS, 'readonly');
      const store = tx.objectStore(STORE_PREFS);
      const req = store.get(DB_SETTINGS_KEY);
      req.onsuccess = () => resolve(req.result as ZosSettings | undefined);
      req.onerror = () => reject(req.error);
    });
    db.close();

    if (result && (result.theme === 'dark' || result.theme === 'light')) {
      const customUrl =
        typeof result.customWallpaperDataUrl === 'string' ? result.customWallpaperDataUrl : null;
      const secretUnlocked = Boolean(result.secretWallpaperUnlocked);
      return {
        theme: result.theme,
        wallpaper: normalizeWallpaper(result.wallpaper, customUrl, secretUnlocked),
        customWallpaperDataUrl: customUrl,
        secretWallpaperUnlocked: secretUnlocked,
      };
    }
  } catch {
    // Fallback to localStorage below
  }

  try {
    const raw = window.localStorage.getItem(LS_SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ZosSettings>;
      const customUrl =
        typeof parsed.customWallpaperDataUrl === 'string' ? parsed.customWallpaperDataUrl : null;
      const secretUnlocked = Boolean(parsed.secretWallpaperUnlocked);
      return {
        theme: parsed.theme === 'light' ? 'light' : 'dark',
        wallpaper: normalizeWallpaper(parsed.wallpaper, customUrl, secretUnlocked),
        customWallpaperDataUrl: customUrl,
        secretWallpaperUnlocked: secretUnlocked,
      };
    }
  } catch {
    // Ignore storage errors
  }

  return DEFAULT_SETTINGS;
}

export async function saveSettings(settings: ZosSettings): Promise<void> {
  try {
    window.localStorage.setItem(LS_SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore localStorage quota errors
  }

  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_PREFS, 'readwrite');
      const store = tx.objectStore(STORE_PREFS);
      const req = store.put(settings, DB_SETTINGS_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
    db.close();
  } catch {
    // IndexedDB unavailable; localStorage already updated
  }
}

export async function loadNotes(): Promise<ZosNote[]> {
  try {
    const db = await openDatabase();
    const notes = await new Promise<ZosNote[]>((resolve, reject) => {
      const tx = db.transaction(STORE_NOTES, 'readonly');
      const store = tx.objectStore(STORE_NOTES);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as ZosNote[]) ?? []);
      req.onerror = () => reject(req.error);
    });
    db.close();

    if (Array.isArray(notes) && notes.length > 0) {
      return notes.sort((a, b) => b.updatedAt - a.updatedAt);
    }
  } catch {
    // Fallback to localStorage
  }

  try {
    const raw = window.localStorage.getItem(LS_NOTES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ZosNote[];
      if (Array.isArray(parsed)) {
        return parsed.sort((a, b) => b.updatedAt - a.updatedAt);
      }
    }
  } catch {
    // Ignore errors
  }

  return [];
}

export async function saveNote(note: ZosNote): Promise<void> {
  try {
    const existingRaw = window.localStorage.getItem(LS_NOTES_KEY);
    const existing: ZosNote[] = existingRaw ? (JSON.parse(existingRaw) as ZosNote[]) : [];
    const filtered = existing.filter((item) => item.id !== note.id);
    window.localStorage.setItem(LS_NOTES_KEY, JSON.stringify([note, ...filtered]));
  } catch {
    // Ignore localStorage errors
  }

  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NOTES, 'readwrite');
      const store = tx.objectStore(STORE_NOTES);
      const req = store.put(note);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
    db.close();
  } catch {
    // Fallback already handled
  }
}

export async function deleteNote(noteId: string): Promise<void> {
  try {
    const existingRaw = window.localStorage.getItem(LS_NOTES_KEY);
    if (existingRaw) {
      const existing = JSON.parse(existingRaw) as ZosNote[];
      window.localStorage.setItem(
        LS_NOTES_KEY,
        JSON.stringify(existing.filter((item) => item.id !== noteId)),
      );
    }
  } catch {
    // Ignore localStorage errors
  }

  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NOTES, 'readwrite');
      const store = tx.objectStore(STORE_NOTES);
      const req = store.delete(noteId);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
    db.close();
  } catch {
    // Fallback already handled
  }
}

export function loadBrowserHistory(): string[] {
  try {
    const raw = window.localStorage.getItem(LS_BROWSER_HISTORY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as string[];
      if (Array.isArray(parsed)) {
        return parsed.slice(0, 8);
      }
    }
  } catch {
    // Ignore
  }
  return [];
}

export function saveBrowserHistoryItem(url: string): string[] {
  const existing = loadBrowserHistory().filter((item) => item !== url);
  const updated = [url, ...existing].slice(0, 8);
  try {
    window.localStorage.setItem(LS_BROWSER_HISTORY_KEY, JSON.stringify(updated));
  } catch {
    // Ignore
  }
  return updated;
}

export function isIndexedDbSupported(): boolean {
  return typeof window !== 'undefined' && 'indexedDB' in window;
}
