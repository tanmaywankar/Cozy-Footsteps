import { useEffect, useState } from 'react';
import {
  Wallet,
  Footprints,
  PencilRuler,
  X,
  Sofa,
  Sprout,
  Cat,
  Soup,
  Monitor,
  Image as ImageIcon,
  RotateCw,
  ArchiveRestore,
  Check
} from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { FURNITURE_CATALOG, getFurniturePose, getFurnitureSprite } from '../data/catalog';
import IsoRoomCanvas from './IsoRoomCanvas';

const TABS = [
  { id: 'furniture', cats: ['Furniture', 'Bedroom'], icon: Sofa },
  { id: 'plants', cats: ['Plants'], icon: Sprout },
  { id: 'pets', cats: ['Pets'], icon: Cat },
  { id: 'food', cats: ['Food'], icon: Soup },
  { id: 'tech', cats: ['Tech', 'Lighting'], icon: Monitor },
  { id: 'wall', cats: ['Decor'], icon: ImageIcon }
];

export default function BuildingView({ isEditMode, setIsEditMode }) {
  const { state, savePlacedItems } = useGameStore();
  const [timeStr, setTimeStr] = useState('');
  const [activeCat, setActiveCat] = useState('furniture');
  const [pendingItem, setPendingItem] = useState(null);
  const [selectedPlacedId, setSelectedPlacedId] = useState(null);

  useEffect(() => {
    const tick = () =>
      setTimeStr(
        new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        })
      );
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  const placedItems = state?.placedItems || [];
  const activeTabCats = TABS.find((t) => t.id === activeCat)?.cats || [];

  const bagItems = FURNITURE_CATALOG.filter((item) =>
    activeTabCats.includes(item.category)
  );

  const handlePlacePending = (col, row) => {
    if (!pendingItem) return;
    const newInstanceId = `${pendingItem.itemId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    savePlacedItems([
      ...placedItems,
      {
        instanceId: newInstanceId,
        itemId: pendingItem.itemId,
        rotation: pendingItem.rotation || 0,
        col,
        row
      }
    ]);
    setPendingItem(null);
    setSelectedPlacedId(newInstanceId);
  };

  const handleMovePlaced = (instanceId, col, row) => {
    savePlacedItems(
      placedItems.map((it) =>
        it.instanceId === instanceId ? { ...it, col, row } : it
      )
    );
  };

  const activeItem =
    pendingItem ||
    (selectedPlacedId ? placedItems.find((it) => it.instanceId === selectedPlacedId) : null);
  const canRotateActive = activeItem
    ? getFurniturePose(activeItem.itemId, activeItem.rotation || 0).canRotate
    : false;

  const handleRotateSelected = () => {
    if (pendingItem) {
      const pose = getFurniturePose(pendingItem.itemId, pendingItem.rotation || 0);
      if (!pose.canRotate) return;
      setPendingItem({
        ...pendingItem,
        rotation: ((pendingItem.rotation || 0) + 1) % pose.rotationCount
      });
      return;
    }
    if (selectedPlacedId) {
      savePlacedItems(
        placedItems.map((it) => {
          if (it.instanceId !== selectedPlacedId) return it;
          const pose = getFurniturePose(it.itemId, it.rotation || 0);
          if (!pose.canRotate) return it;
          return { ...it, rotation: ((it.rotation || 0) + 1) % pose.rotationCount };
        })
      );
    }
  };

  const handleStoreSelected = () => {
    if (!selectedPlacedId) return;
    savePlacedItems(placedItems.filter((it) => it.instanceId !== selectedPlacedId));
    setSelectedPlacedId(null);
  };

  const exitEditMode = () => {
    setPendingItem(null);
    setSelectedPlacedId(null);
    setIsEditMode(false);
  };

  const showDrawer = isEditMode && !pendingItem && !selectedPlacedId;

  return (
    <div className="relative h-full w-full overflow-hidden">
      <IsoRoomCanvas
        placedItems={placedItems}
        isEditMode={isEditMode}
        pendingItem={pendingItem}
        selectedPlacedId={selectedPlacedId}
        onPlacePending={handlePlacePending}
        onMovePlaced={handleMovePlaced}
        onSelectPlaced={(id) => {
          setPendingItem(null);
          setSelectedPlacedId(id);
        }}
      />

      {/* Top HUD: Live Clock + Stacked Wallet & Steps Today Pills */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 mx-auto flex max-w-[540px] items-start justify-between p-4">
        <span className="px-2 py-1 text-lg font-extrabold text-neutral-800">
          {timeStr}
        </span>

        <div className="pointer-events-auto flex flex-col items-end gap-2">
          {/* Money Pill */}
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 shadow-md">
            <Wallet className="h-4 w-4 text-amber-500 stroke-[2.2]" />
            <span className="text-sm font-extrabold text-neutral-800">
              {(state?.user?.coins ?? 0).toLocaleString()}
            </span>
          </div>

          {/* Steps Today Pill */}
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 shadow-md">
            <Footprints className="h-4 w-4 text-emerald-500 stroke-[2.2]" />
            <span className="text-xs font-extrabold text-neutral-800">
              {(state?.user?.todaySteps ?? 0).toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Floating Action Pill when Positioning Ghost Item OR Inspecting a Placed Item */}
      {isEditMode && (pendingItem || selectedPlacedId) && (
        <div className="absolute inset-x-0 bottom-8 z-30 flex justify-center px-4">
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 shadow-xl">
            {canRotateActive && (
              <button
                onClick={handleRotateSelected}
                className="flex cursor-pointer items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-2 text-xs font-bold text-neutral-800 transition hover:bg-slate-200 active:scale-95"
              >
                <RotateCw className="h-4 w-4" />
                Rotate
              </button>
            )}

            {selectedPlacedId && (
              <button
                onClick={handleStoreSelected}
                className="flex cursor-pointer items-center gap-1.5 rounded-full bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-600 transition hover:bg-rose-100 active:scale-95"
              >
                <ArchiveRestore className="h-4 w-4" />
                Store
              </button>
            )}

            <button
              onClick={() => {
                setPendingItem(null);
                setSelectedPlacedId(null);
              }}
              className="flex cursor-pointer items-center gap-1 rounded-full bg-emerald-500 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-600 active:scale-95"
            >
              <Check className="h-4 w-4 stroke-[2.5]" />
              {pendingItem ? 'Cancel' : 'Done'}
            </button>
          </div>
        </div>
      )}

      {/* Sliding Box-Inside-Box Furniture Card */}
      <div
        className={`absolute inset-x-3 bottom-4 z-30 mx-auto max-w-[440px] rounded-[28px] bg-white p-2.5 shadow-2xl transition-all duration-300 ${
          showDrawer
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-12 opacity-0'
        }`}
      >
        <div className="flex items-center gap-1 px-2 pt-1">
          {TABS.map(({ id, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveCat(id)}
              className={`flex h-9 w-11 cursor-pointer items-center justify-center rounded-t-xl transition ${
                activeCat === id
                  ? 'bg-neutral-100 text-neutral-900'
                  : 'text-neutral-500 hover:text-neutral-800'
              }`}
            >
              <Icon className="h-5 w-5 stroke-[2]" />
            </button>
          ))}
        </div>

        <div
          className={`flex min-h-[210px] max-h-[240px] flex-col overflow-y-auto rounded-[20px] bg-neutral-100 p-4 ${
            bagItems.length === 0 ? 'justify-center' : 'justify-start'
          }`}
        >
          {bagItems.length === 0 ? (
            <p className="text-center text-sm font-medium text-neutral-500">
              No items to display yet!
            </p>
          ) : (
            <div className="grid w-full grid-cols-4 gap-2.5 self-start">
              {bagItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setSelectedPlacedId(null);
                    setPendingItem({
                      itemId: item.id,
                      rotation: 0
                    });
                  }}
                  className="flex cursor-pointer flex-col items-center rounded-2xl border-2 border-transparent bg-white p-2 shadow-xs transition hover:border-emerald-400 active:scale-95"
                >
                  <img
                    src={getFurnitureSprite(item.id, 0)}
                    alt={item.name}
                    style={{ filter: 'saturate(1.2) contrast(1.2)' }}
                    className="mb-1 h-11 w-11 object-contain"
                  />
                  <span className="line-clamp-1 text-[11px] font-bold text-neutral-700">
                    {item.name}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Single Morphing Edit <-> Close FAB */}
      <div className="pointer-events-none absolute inset-x-3 bottom-0 z-40 mx-auto max-w-[440px]">
        <button
          onClick={() => (isEditMode ? exitEditMode() : setIsEditMode(true))}
          aria-label={isEditMode ? 'Close Edit Mode' : 'Edit Room'}
          className={`pointer-events-auto absolute right-3 flex h-13 w-13 cursor-pointer items-center justify-center rounded-full text-white shadow-lg transition-all duration-300 active:scale-95 ${
            isEditMode
              ? `${showDrawer ? 'bottom-7' : 'bottom-8'} rotate-90 bg-red-700 hover:bg-red-800`
              : 'bottom-24 rotate-0 bg-sky-500 hover:bg-sky-600'
          }`}
        >
          {isEditMode ? (
            <X className="h-6 w-6 stroke-[2.8]" />
          ) : (
            <PencilRuler className="h-6 w-6 stroke-[2.2]" />
          )}
        </button>
      </div>
    </div>
  );
}