import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { PasswordEntry } from '@/types';

const STORAGE_KEY = 'passwords';

const loadFromStorage = (): PasswordEntry[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const saveToStorage = (entries: PasswordEntry[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
};

interface PasswordStore {
  entries: PasswordEntry[];
  load: () => void;
  addEntry: (entry: Omit<PasswordEntry, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateEntry: (id: string, data: Partial<PasswordEntry>) => void;
  deleteEntry: (id: string) => void;
  getEntry: (id: string) => PasswordEntry | undefined;
}

export const usePasswordStore = create<PasswordStore>()(
  immer((set, get) => ({
    entries: [],

    load: () => {
      const saved = loadFromStorage();
      set({ entries: saved });
    },

    addEntry: (entry) => {
      const now = new Date().toISOString();
      const newEntry: PasswordEntry = {
        ...entry,
        id: crypto.randomUUID(),
        createdAt: now,
        updatedAt: now,
      };
      set((state) => {
        state.entries.push(newEntry);
      });
      saveToStorage(get().entries);
    },

    updateEntry: (id, data) => {
      set((state) => {
        const entry = state.entries.find((e) => e.id === id);
        if (entry) {
          Object.assign(entry, data, { updatedAt: new Date().toISOString() });
        }
      });
      saveToStorage(get().entries);
    },

    deleteEntry: (id) => {
      set((state) => {
        const index = state.entries.findIndex((e) => e.id === id);
        if (index !== -1) state.entries.splice(index, 1);
      });
      saveToStorage(get().entries);
    },

    getEntry: (id) => {
      return get().entries.find((e) => e.id === id);
    },
  }))
);