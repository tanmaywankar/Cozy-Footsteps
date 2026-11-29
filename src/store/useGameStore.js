import { useState, useEffect } from 'react';
import { INITIAL_SAVE_DATA } from '../data/seedData';
import { FURNITURE_CATALOG } from '../data/catalog';

const STORAGE_KEY = 'cozy_footsteps_save_v1';
const STEPS_PER_COIN = 10; // 10 steps = 1 coin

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

export function useGameStore() {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_SAVE_DATA;
    } catch {
      return INITIAL_SAVE_DATA;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  // 1. Walking: Add steps and mint step-coins
  const addSteps = (stepDelta) => {
    if (stepDelta <= 0) return;
    const earnedCoins = Math.floor(stepDelta / STEPS_PER_COIN);
    setState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        todaySteps: prev.user.todaySteps + stepDelta,
        totalSteps: prev.user.totalSteps + stepDelta,
        coins: prev.user.coins + earnedCoins
      }
    }));
  };

  // 2. Profile: Update display name, custom @handle, town, or bio
  const updateProfile = ({ name, handle, townName, bio }) => {
    setState((prev) => {
      const nextHandle = handle !== undefined ? normalizeHandle(handle) : prev.user.handle;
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

    setState((prev) => ({
      ...prev,
      user: { ...prev.user, coins: prev.user.coins - item.price },
      inventory: [...prev.inventory, newInstance],
      wishlist: prev.wishlist.filter((id) => id !== itemId)
    }));
    return true;
  };

  // 4. Shop: Pin/unpin item to wishlist (max 6)
  const toggleWishlist = (itemId) => {
    setState((prev) => {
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
    setState((prev) => {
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
    setState((prev) => {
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

  // 7. Room: Save placed furniture layout (used on Day 5)
  const savePlacedItems = (newPlacedItems) => {
    setState((prev) => ({
      ...prev,
      placedItems: newPlacedItems
    }));
  };

  // Dev helper: Reset save back to initial seed
  const resetSave = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_SAVE_DATA);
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