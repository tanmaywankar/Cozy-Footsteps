import { useState } from 'react';
import { TramFront, Ticket, Home, Store, X, Plus } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';

export default function MapView({ onOpenProfile, onGoHome }) {
  const { state } = useGameStore();
  const [mapImgFailed, setMapImgFailed] = useState(false);
  const [isStreetPassOpen, setIsStreetPassOpen] = useState(false);
  const [isStoreToastOpen, setIsStoreToastOpen] = useState(false);

  const user = state?.user || {};

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#cfe4b4]">
      {/* Custom Concept Art Map Layer (drop your drawing at public/assets/town-map.png) */}
      {!mapImgFailed ? (
        <img
          src="/assets/town-map.png"
          alt="Town Map"
          onError={() => setMapImgFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        /* Clean Cozy Meadow Background */
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-b from-[#d9ecc0] via-[#c7e0a8] to-[#b4d492] px-6">
          <span className="pointer-events-none select-none text-center text-5xl font-black tracking-tight text-[#4b6334]/25 uppercase sm:text-6xl">
            Map yet to be designed
          </span>
        </div>
      )}

      {/* Top HUD: StreetPass Ticket Button (Left) + Avatar Circle (Right) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 mx-auto flex max-w-[540px] items-center justify-between p-4">
        <button
          onClick={() => setIsStreetPassOpen(true)}
          aria-label="StreetPass"
          className="pointer-events-auto relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#fbf8f1] text-neutral-800 shadow-lg transition hover:scale-105 active:scale-95"
        >
          <Ticket className="h-5 w-5 text-emerald-600 stroke-[2.2]" />
        </button>

        <button
          onClick={() => onOpenProfile?.()}
          aria-label="Open Profile"
          className="pointer-events-auto flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#d8e8c8] text-base font-extrabold text-neutral-800 shadow-lg transition hover:scale-105 active:scale-95"
        >
          {(user.name || 'M')[0].toUpperCase()}
        </button>
      </div>

      {/* Interactive Town Landmarks */}
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-[540px]">
        {/* Train Station Pin */}
        <button
          onClick={() => setIsStreetPassOpen(true)}
          className="pointer-events-auto absolute top-[26%] left-[18%] flex cursor-pointer flex-col items-center gap-1 transition hover:scale-105 active:scale-95"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-white bg-emerald-500 text-white shadow-lg">
            <TramFront className="h-6 w-6 stroke-[2.2]" />
          </div>
          <span className="rounded-full border border-neutral-200 bg-white/95 px-2.5 py-0.5 text-[11px] font-extrabold text-neutral-800 shadow-xs">
            Station
          </span>
        </button>

        {/* Your Cabin Pin */}
        <button
          onClick={() => onGoHome?.()}
          className="pointer-events-auto absolute top-[30%] right-[18%] flex cursor-pointer flex-col items-center gap-1 transition hover:scale-105 active:scale-95"
        >
          <div className="flex h-13 w-13 items-center justify-center rounded-2xl border-2 border-white bg-amber-500 text-white shadow-lg">
            <Home className="h-6 w-6 stroke-[2.2]" />
          </div>
          <span className="rounded-full border border-neutral-200 bg-white/95 px-2.5 py-0.5 text-[11px] font-extrabold text-neutral-800 shadow-xs">
            {user.townName || 'Your Cabin'}
          </span>
        </button>

        {/* General Store Pin */}
        <button
          onClick={() => setIsStoreToastOpen(true)}
          className="pointer-events-auto absolute top-[65%] left-[24%] flex cursor-pointer flex-col items-center gap-1 transition hover:scale-105 active:scale-95"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-white bg-sky-500 text-white shadow-lg">
            <Store className="h-6 w-6 stroke-[2.2]" />
          </div>
          <span className="rounded-full border border-neutral-200 bg-white/95 px-2.5 py-0.5 text-[11px] font-extrabold text-neutral-800 shadow-xs">
            General Store
          </span>
        </button>
      </div>

      {/* General Store Preview Modal */}
      {isStoreToastOpen && (
        <div
          onClick={() => setIsStoreToastOpen(false)}
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/35 p-5 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[340px] rounded-[28px] border border-neutral-200 bg-[#fbf8f1] p-5 text-center shadow-2xl"
          >
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
              <Store className="h-6 w-6 stroke-[2.2]" />
            </div>
            <h3 className="text-base font-extrabold text-neutral-900">
              General Store
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-neutral-600">
              All 53 furniture items are currently unlocked free inside your Home
              Edit Drawer for Proto v1!
            </p>
            <button
              onClick={() => setIsStoreToastOpen(false)}
              className="mt-4 w-full cursor-pointer rounded-full bg-neutral-900 py-2.5 text-xs font-bold text-white transition active:scale-95"
            >
              Got it
            </button>
          </div>
        </div>
      )}

      {/* Floating Round Friends Dialog */}
      {isStreetPassOpen && (
        <div
          onClick={() => setIsStreetPassOpen(false)}
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/35 p-5 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex min-h-[168px] w-full max-w-[320px] flex-col justify-between rounded-[32px] border border-neutral-200 bg-[#fbf8f1] p-6 shadow-2xl"
          >
            <button
              onClick={() => setIsStreetPassOpen(false)}
              aria-label="Close"
              className="absolute top-4 right-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-neutral-200/70 text-neutral-700 transition hover:bg-neutral-200 active:scale-95"
            >
              <X className="h-4 w-4 stroke-[2.4]" />
            </button>

            <div className="flex flex-1 items-center justify-center pt-4 pb-8 text-center">
              <p className="text-sm font-bold text-neutral-700">
                Get started by adding friends
              </p>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                disabled
                aria-label="Add friends (disabled)"
                className="flex h-11 w-11 cursor-not-allowed items-center justify-center rounded-full bg-neutral-200 text-neutral-400 shadow-xs"
              >
                <Plus className="h-5 w-5 stroke-[2.5]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
