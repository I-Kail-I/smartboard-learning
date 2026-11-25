import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  PersistStorage,
  StateStorage,
  StorageValue,
} from "zustand/middleware";

export const POINTS_PER_LEVEL = 100;
export const PROGRESS_STORAGE_KEY = "kiddiemath:progress";

const LEGACY_POINTS_KEY = "kiddiemath:points";
const LEGACY_LEVELS_SUFFIX = ":completed-levels";

export type CompleteLevelResult =
  | "awarded"
  | "already"
  | "invalid"
  | "storage-error";

export type RedeemRewardResult =
  | "redeemed"
  | "already"
  | "insufficient"
  | "invalid"
  | "storage-error";

type ProgressState = {
  points: number;
  completed: Record<string, number[]>;
  redeemedRewards: string[];
  completeLevel: (activityId: string, levelId: number) => CompleteLevelResult;
  redeemReward: (rewardId: string, cost: number) => RedeemRewardResult;
};

type PersistedProgress = Pick<
  ProgressState,
  "points" | "completed" | "redeemedRewards"
>;

const EMPTY_LEVELS: number[] = [];

const storageHealth = create<{ error: string | null }>(() => ({ error: null }));

function reportStorageError() {
  storageHealth.setState({
    error: "Poin dan progres tidak dapat disimpan di penyimpanan browser.",
  });
}

function clearStorageError() {
  if (storageHealth.getState().error !== null) {
    storageHealth.setState({ error: null });
  }
}

const safeStorage = {
  getItem: (name) => {
    try {
      return localStorage.getItem(name);
    } catch {
      reportStorageError();
      return null;
    }
  },
  setItem: (name, value) => {
    try {
      localStorage.setItem(name, value);
      clearStorageError();
    } catch {
      reportStorageError();
    }
  },
  removeItem: (name) => {
    try {
      localStorage.removeItem(name);
      clearStorageError();
    } catch {
      reportStorageError();
    }
  },
} satisfies StateStorage;

const progressStorage: PersistStorage<PersistedProgress> = {
  getItem: (name) => {
    const value = safeStorage.getItem(name);
    if (value === null) return null;
    try {
      return JSON.parse(value) as StorageValue<PersistedProgress>;
    } catch {
      reportStorageError();
      return null;
    }
  },
  setItem: (name, value) => {
    safeStorage.setItem(name, JSON.stringify(value));
  },
  removeItem: (name) => {
    safeStorage.removeItem(name);
  },
};

function isValidPoints(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function sanitizeCompleted(value: unknown): Record<string, number[]> {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }

  const completed: Record<string, number[]> = {};
  for (const [activityId, levels] of Object.entries(value)) {
    const sanitized = sanitizeLevels(levels);
    if (sanitized.length > 0) completed[activityId] = sanitized;
  }
  return completed;
}

function sanitizeRedeemedRewards(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [
    ...new Set(
      value.filter(
        (reward): reward is string =>
          typeof reward === "string" && reward.length > 0,
      ),
    ),
  ];
}

function sanitizeLevels(value: unknown): number[] {
  if (!Array.isArray(value)) return [];

  const levels = value.filter(
    (level): level is number =>
      typeof level === "number" && Number.isInteger(level) && level >= 1,
  );
  if (levels.length !== value.length) return [];

  const unique = [...new Set(levels)].sort((a, b) => a - b);
  const contiguous = unique.every((level, index) => level === index + 1);
  return contiguous ? unique : [];
}

function getLegacyActivityId(key: string) {
  if (
    key.startsWith("kiddiemath:game:") &&
    key.endsWith(LEGACY_LEVELS_SUFFIX)
  ) {
    return key.slice("kiddiemath:game:".length, -LEGACY_LEVELS_SUFFIX.length);
  }
  if (key.startsWith("kiddiemath:") && key.endsWith(LEGACY_LEVELS_SUFFIX)) {
    return key.slice("kiddiemath:".length, -LEGACY_LEVELS_SUFFIX.length);
  }
  return null;
}

function readLegacyPoints(value: string | null) {
  if (value === null || !/^\d+$/.test(value)) return 0;
  const points = Number(value);
  return Number.isSafeInteger(points) ? points : 0;
}

function readLegacyLevels(value: string | null) {
  if (value === null) return [] as number[];
  try {
    return sanitizeLevels(JSON.parse(value));
  } catch {
    return [] as number[];
  }
}

function migrateLegacyProgress() {
  try {
    if (localStorage.getItem(PROGRESS_STORAGE_KEY) !== null) return;

    const completed: Record<string, number[]> = {};
    const legacyKeys: string[] = [];

    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      if (!key) continue;

      const activityId = getLegacyActivityId(key);
      if (!activityId) continue;

      const levels = readLegacyLevels(localStorage.getItem(key));
      if (levels.length > 0) completed[activityId] = levels;
      legacyKeys.push(key);
    }

    const points = readLegacyPoints(localStorage.getItem(LEGACY_POINTS_KEY));
    const persisted: StorageValue<PersistedProgress> = {
      state: { points, completed, redeemedRewards: [] },
      version: 1,
    };

    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(persisted));
    for (const key of legacyKeys) localStorage.removeItem(key);
    localStorage.removeItem(LEGACY_POINTS_KEY);
  } catch {
    reportStorageError();
  }
}

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      points: 0,
      completed: {},
      redeemedRewards: [],
      completeLevel(activityId, levelId) {
        const done = get().completed[activityId] ?? EMPTY_LEVELS;
        if (done.includes(levelId)) return "already";

        const nextLevels = [...done, levelId].sort((a, b) => a - b);
        const contiguous = nextLevels.every(
          (level, index) => level === index + 1,
        );
        if (!contiguous) return "invalid";

        const nextPoints = get().points + POINTS_PER_LEVEL;
        if (!Number.isSafeInteger(nextPoints)) {
          reportStorageError();
          return "storage-error";
        }

        const previous = { points: get().points, completed: get().completed };
        set({
          points: nextPoints,
          completed: { ...get().completed, [activityId]: nextLevels },
        });

        if (storageHealth.getState().error !== null) {
          set(previous);
          return "storage-error";
        }
        return "awarded";
      },
      redeemReward(rewardId, cost) {
        if (!rewardId || !Number.isSafeInteger(cost) || cost <= 0) {
          return "invalid";
        }

        const redeemedRewards = get().redeemedRewards;
        if (redeemedRewards.includes(rewardId)) return "already";
        const points = get().points;
        if (points < cost) return "insufficient";

        const previous = { points, redeemedRewards };
        set({
          points: points - cost,
          redeemedRewards: [...redeemedRewards, rewardId],
        });

        if (storageHealth.getState().error !== null) {
          set(previous);
          return "storage-error";
        }
        return "redeemed";
      },
    }),
    {
      name: PROGRESS_STORAGE_KEY,
      version: 1,
      storage: progressStorage,
      skipHydration: true,
      partialize: (state) => ({
        points: state.points,
        completed: state.completed,
        redeemedRewards: state.redeemedRewards,
      }),
      merge: (persistedState, currentState) => {
        const persisted = persistedState as Partial<PersistedProgress> | null;
        return {
          ...currentState,
          points: isValidPoints(persisted?.points) ? persisted.points : 0,
          completed: sanitizeCompleted(persisted?.completed),
          redeemedRewards: sanitizeRedeemedRewards(persisted?.redeemedRewards),
        };
      },
    },
  ),
);

export function useProgressHydrated() {
  return useSyncExternalStore(
    (onStoreChange) => useProgress.persist.onFinishHydration(onStoreChange),
    () => useProgress.persist.hasHydrated(),
    () => false,
  );
}

export function useStorageError() {
  return storageHealth((state) => state.error);
}

export function useActivityProgress(activityId: string) {
  const points = useProgress((state) => state.points);
  const completedLevels =
    useProgress((state) => state.completed[activityId]) ?? EMPTY_LEVELS;
  const completeLevel = useProgress((state) => state.completeLevel);
  const hydrated = useProgressHydrated();
  const storageError = useStorageError();

  return { points, completedLevels, completeLevel, hydrated, storageError };
}

export function hydrateProgress() {
  if (typeof window === "undefined") return;
  if (useProgress.persist.hasHydrated()) return;

  migrateLegacyProgress();
  void useProgress.persist.rehydrate();
}

export function subscribeToProgressStorage() {
  if (typeof window === "undefined") return () => {};

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== PROGRESS_STORAGE_KEY) return;
    void useProgress.persist.rehydrate();
  };

  window.addEventListener("storage", handleStorage);
  return () => window.removeEventListener("storage", handleStorage);
}
