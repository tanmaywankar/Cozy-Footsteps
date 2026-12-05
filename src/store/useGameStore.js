import { useState, useEffect } from 'react';
import { INITIAL_SAVE_DATA } from '../data/seedData';
import { FURNITURE_CATALOG } from '../data/catalog';

const STORAGE_KEY = 'cozy_footsteps_save_v1';
const SYNC_EVENT = 'cozy-store-updated';
const STEPS_PER_COIN = 10; // 10 steps = 1 coin

function getTodayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getTodayKey(d);
}

// Ensures todaySteps resets to 0 whenever the calendar date rolls over
function syncDailyRollover(saveData) {
  const today = getTodayKey();
  const lastDate = saveData?.user?.lastStepDate;

  if (!lastDate) {
    return {
      ...saveData,
      user: {
        ...saveData.user,
        lastStepDate: today
      }
    };
  }

  if (lastDate === today) return saveData;

  const walkedYesterday =
    lastDate === getYesterdayKey() && (saveData.user.todaySteps ?? 0) > 0;

  return {
    ...saveData,
    user: {
      ...saveData.user,
      todaySteps: 0,
      lastStepDate: today,
      streakDays: walkedYesterday ? (saveData.user.streakDays ?? 1) + 1 : 0
    }
  };
}

// Cleans user-typed handles into valid lowercase @handles (e.g. "Tanmay.Wankar" -> "@tanmay.wankar")
export function normalizeHandle(rawHandle) {
  const cleaned = rawHandle
    .trim()
    .toLowerCase()
    .replace(/^@+/, '')
    .replace(/[^a-z0-9._]/g, '')
    .slice(0, 20);
  return cleaned ? `@${cleaned}` : '@traveler';
}

const OLD_SEEDED_FRIEND_IDS = new Set(['usr_hana_02', 'usr_leo_03', 'usr_sora_04']);
const OLD_SEEDED_VISITOR_IDS = new Set(['vis_kaito_01', 'vis_mira_02', 'sp_ren', 'sp_mira', 'sp_kai']);

function syncSeededFriends(saveData) {
  const existing = saveData?.friends || [];
  const hasOldSeeds = existing.some((f) => OLD_SEEDED_FRIEND_IDS.has(f.id));
  const nextFriends =
    existing.length === 0 || hasOldSeeds
      ? [
          ...INITIAL_SAVE_DATA.friends,
          ...existing.filter((f) => !OLD_SEEDED_FRIEND_IDS.has(f.id))
        ]
      : existing;

  const existingVisitors = saveData?.stationVisitors || [];
  const nextVisitors = existingVisitors.filter(
    (v) => !OLD_SEEDED_VISITOR_IDS.has(v.visitorId || v.id)
  );

  if (nextFriends === existing && nextVisitors.length === existingVisitors.length) {
    return saveData;
  }

  return {
    ...saveData,
    friends: nextFriends,
    stationVisitors: nextVisitors
  };
}

export function useGameStore() {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : INITIAL_SAVE_DATA;
      return syncSeededFriends(syncDailyRollover(parsed));
    } catch {
      return syncDailyRollover(INITIAL_SAVE_DATA);
    }
  });

  useEffect(() => {
    const handleSync = () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) setState(syncDailyRollover(JSON.parse(saved)));
      } catch {
        // ignore parse errors
      }
    };
    window.addEventListener(SYNC_EVENT, handleSync);
    return () => window.removeEventListener(SYNC_EVENT, handleSync);
  }, []);

  const commitState = (updater) => {
    setState((prev) => {
      const rolled = syncDailyRollover(prev);
      const next = typeof updater === 'function' ? updater(rolled) : updater;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      queueMicrotask(() => window.dispatchEvent(new Event(SYNC_EVENT)));
      return next;
    });
  };

  // 1. Walking: Add steps and mint step-coins
  const addSteps = (stepDelta) => {
    if (stepDelta <= 0) return;
    const earnedCoins = Math.floor(stepDelta / STEPS_PER_COIN);
    const today = getTodayKey();

    commitState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        todaySteps: (prev.user.todaySteps ?? 0) + stepDelta,
        totalSteps: (prev.user.totalSteps ?? 0) + stepDelta,
        coins: (prev.user.coins ?? 0) + earnedCoins,
        lastStepDate: today,
        streakDays: Math.max(1, prev.user.streakDays ?? 1)
      }
    }));
  };

  // 2. Profile: Update display name, custom @handle, town, or bio
  const updateProfile = ({ name, handle, townName, bio }) => {
    commitState((prev) => {
      const nextHandle =
        handle !== undefined ? normalizeHandle(handle) : prev.user.handle;
      const handleChanged = nextHandle !== prev.user.handle;
      return {
        ...prev,
        user: {
          ...prev.user,
          name: name?.trim() || prev.user.name,
          handle: nextHandle,
          handleClaimed: handleChanged ? false : prev.user.handleClaimed,
          townName: townName?.trim() || prev.user.townName,
          bio: bio !== undefined ? bio.trim() : prev.user.bio
        }
      };
    });
  };

  // 3. Shop: Buy item into inventory (supports owning duplicates)
  const buyItem = (itemId) => {
    const item = FURNITURE_CATALOG.find((i) => i.id === itemId);
    if (!item || state.user.coins < item.price) return false;

    const newInstance = {
      instanceId: `inv_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      itemId: item.id
    };

    commitState((prev) => ({
      ...prev,
      user: { ...prev.user, coins: prev.user.coins - item.price },
      inventory: [...prev.inventory, newInstance],
      wishlist: prev.wishlist.filter((id) => id !== itemId)
    }));
    return true;
  };

  // 4. Shop: Pin/unpin item to wishlist (max 6)
  const toggleWishlist = (itemId) => {
    commitState((prev) => {
      const exists = prev.wishlist.includes(itemId);
      if (exists) {
        return { ...prev, wishlist: prev.wishlist.filter((id) => id !== itemId) };
      }
      if (prev.wishlist.length >= 6) return prev;
      return { ...prev, wishlist: [...prev.wishlist, itemId] };
    });
  };

  // 5. Train Station: Add simulated or geohash passerby
  const addStationVisitor = (visitor) => {
    commitState((prev) => {
      if (prev.stationVisitors.some((v) => v.visitorId === visitor.visitorId)) {
        return prev;
      }
      return {
        ...prev,
        stationVisitors: [visitor, ...prev.stationVisitors]
      };
    });
  };

  // 6. Social: Add friend from Train Station or QR scan
  const addFriend = (person) => {
    commitState((prev) => {
      const targetId = person.id || person.visitorId;
      if (prev.friends.some((f) => f.id === targetId)) return prev;

      const newFriend = {
        id: targetId,
        name: person.name,
        handle: normalizeHandle(person.handle || person.name),
        townName: person.townName || 'Cozy Town',
        bio: person.bio || 'Met at the Train Station!',
        avatarId: person.avatarId || 'avatar_f1',
        joinedAt: 'Nov 2026',
        stats: person.stats || {
          totalSteps: 18500,
          streakDays: 3,
          roomsVisited: 5,
          itemsOwned: 6
        },
        roomLayout: person.roomLayout || []
      };

      return {
        ...prev,
        friends: [newFriend, ...prev.friends]
      };
    });
  };

  // 7. Room: Save placed furniture layout
  const savePlacedItems = (newPlacedItems) => {
    commitState((prev) => ({
      ...prev,
      placedItems: newPlacedItems
    }));
  };

  // Dev helper: Reset save back to initial seed
  const resetSave = () => {
    localStorage.removeItem(STORAGE_KEY);
    const fresh = syncDailyRollover(INITIAL_SAVE_DATA);
    setState(fresh);
    queueMicrotask(() => window.dispatchEvent(new Event(SYNC_EVENT)));
  };

  return {
    state,
    addSteps,
    updateProfile,
    buyItem,
    toggleWishlist,
    addStationVisitor,
    addFriend,
    savePlacedItems,
    resetSave
  };
}