import { useState } from 'react';
import {
  TramFront,
  Home,
  Store,
  UserPlus,
  Check,
  Sparkles,
  X,
  Footprints
} from 'lucide-react';
import { useGameStore } from '../store/useGameStore';

const SIMULATED_PASSERSBY = [
  {
    visitorId: 'sp_ren',
    name: 'Ren',
    handle: '@ren.walks',
    townName: 'Mossy Brook',
    bio: 'Morning coffee & 8k steps daily',
    crossedAt: '2 mins ago • Maple Crossing',
    stepsToday: 6420,
    roomLayout: [
      { instanceId: 'sp_r1', itemId: 'rug_oval_A', rotation: 0, col: 2, row: 2 },
      { instanceId: 'sp_r2', itemId: 'bed_single_A', rotation: 0, col: 0, row: 0 },
      { instanceId: 'sp_r3', itemId: 'couch_pillows', rotation: 1, col: 4, row: 1 },
      { instanceId: 'sp_r4', itemId: 'cactus_medium_A', rotation: 0, col: 0, row: 4 }
    ]
  },
  {
    visitorId: 'sp_mira',
    name: 'Mira',
    handle: '@mira.leaf',
    townName: 'Sunlit Cove',
    bio: 'Collecting every plant in town',
    crossedAt: '14 mins ago • Cedar Station',
    stepsToday: 9150,
    roomLayout: [
      { instanceId: 'sp_m1', itemId: 'rug_rectangle_stripes_A', rotation: 0, col: 2, row: 2 },
      { instanceId: 'sp_m2', itemId: 'shelf_B_large_decorated', rotation: 0, col: 0, row: 0 },
      { instanceId: 'sp_m3', itemId: 'armchair_pillows', rotation: 1, col: 3, row: 1 },
      { instanceId: 'sp_m4', itemId: 'cactus_small_B', rotation: 0, col: 4, row: 4 }
    ]
  },
  {
    visitorId: 'sp_kai',
    name: 'Kai',
    handle: '@kai.steps',
    townName: 'Breeze Hill',
    bio: 'Evening walker & retro gamer',
    crossedAt: '28 mins ago • Old Bridge',
    stepsToday: 4890,
    roomLayout: [
      { instanceId: 'sp_k1', itemId: 'rug_rectangle_A', rotation: 0, col: 1, row: 2 },
      { instanceId: 'sp_k2', itemId: 'bed_double_B', rotation: 0, col: 0, row: 0 },
      { instanceId: 'sp_k3', itemId: 'table_low', rotation: 0, col: 2, row: 3 },
      { instanceId: 'sp_k4', itemId: 'lamp_standing', rotation: 0, col: 5, row: 0 }
    ]
  }
];

export default function MapView({
  onOpenProfile,
  onGoHome,
  onVisitTraveler
}) {
  const { state, addStationVisitor, addFriend } = useGameStore();
  const [mapImgFailed, setMapImgFailed] = useState(false);
  const [isStationOpen, setIsStationOpen] = useState(false);
  const [isStoreToastOpen, setIsStoreToastOpen] = useState(false);

  const user = state?.user || {};
  const friends = state?.friends || [];
  const stationVisitors =
    state?.stationVisitors?.length > 0
      ? state.stationVisitors
      : [SIMULATED_PASSERSBY[0]];

  const handleSimulatePass = () => {
    const existingIds = new Set(stationVisitors.map((v) => v.visitorId));
    const nextCandidate =
      SIMULATED_PASSERSBY.find((p) => !existingIds.has(p.visitorId)) || {
        ...SIMULATED_PASSERSBY[
          Math.floor(Math.random() * SIMULATED_PASSERSBY.length)
        ],
        visitorId: `sp_${Date.now()}`,
        crossedAt: 'Just now • Nearby Trail'
      };
    addStationVisitor?.(nextCandidate);
  };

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
        /* Clean Cozy Meadow Placeholder until custom map art is dropped in */
        <div className="relative h-full w-full bg-gradient-to-b from-[#d9ecc0] via-[#c7e0a8] to-[#b4d492]">
          {/* Soft winding path */}
          <svg
            viewBox="0 0 400 800"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full opacity-75"
          >
            <path
              d="M 110 140 Q 260 280 180 430 T 230 690"
              fill="none"
              stroke="#efe2c4"
              strokeWidth="44"
              strokeLinecap="round"
            />
            <path
              d="M 110 140 Q 260 280 180 430 T 230 690"
              fill="none"
              stroke="#dfd0ae"
              strokeWidth="4"
              strokeDasharray="10 10"
              strokeLinecap="round"
            />
          </svg>

          {/* Subtle Art Slot Hint */}
          <div className="pointer-events-none absolute inset-x-0 bottom-24 flex justify-center">
            <span className="rounded-full bg-white/75 px-3 py-1 text-[11px] font-semibold text-neutral-600 backdrop-blur-xs">
              Drop custom map art at public/assets/town-map.png
            </span>
          </div>
        </div>
      )}

      {/* Top HUD: StreetPass Station Badge (Left) + Avatar Circle (Right) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 mx-auto flex max-w-[540px] items-center justify-between p-4">
        <button
          onClick={() => setIsStationOpen(true)}
          aria-label="StreetPass Encounters"
          className="pointer-events-auto relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#fbf8f1] text-neutral-800 shadow-lg transition hover:scale-105 active:scale-95"
        >
          <TramFront className="h-5 w-5 text-emerald-600 stroke-[2.2]" />
          {stationVisitors.length > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-extrabold text-white shadow-xs">
              {stationVisitors.length}
            </span>
          )}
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
          onClick={() => setIsStationOpen(true)}
          className="pointer-events-auto absolute top-[26%] left-[18%] flex cursor-pointer flex-col items-center gap-1 transition hover:scale-105 active:scale-95"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-white bg-emerald-500 text-white shadow-lg">
            <TramFront className="h-6 w-6 stroke-[2.2]" />
          </div>
          <span className="rounded-full border border-neutral-200 bg-white/95 px-2.5 py-0.5 text-[11px] font-extrabold text-neutral-800 shadow-xs">
            Station ({stationVisitors.length})
          </span>
        </button>

        {/* Your Cabin Pin */}
        <button
          onClick={() => onGoHome?.()}
          className="pointer-events-auto absolute top-[46%] right-[18%] flex cursor-pointer flex-col items-center gap-1 transition hover:scale-105 active:scale-95"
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

      {/* StreetPass / Station Passersby Drawer */}
      {isStationOpen && (
        <div
          onClick={() => setIsStationOpen(false)}
          className="fixed inset-0 z-40 flex items-end justify-center bg-black/35 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[480px] rounded-t-[32px] bg-[#fbf8f1] p-5 pb-8 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-extrabold text-neutral-900">
                  StreetPass Station
                </h2>
                <p className="text-xs font-medium text-neutral-500">
                  Walkers you crossed paths with nearby
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleSimulatePass}
                  className="flex cursor-pointer items-center gap-1 rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-600 active:scale-95"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Simulate Pass
                </button>
                <button
                  onClick={() => setIsStationOpen(false)}
                  aria-label="Close Station"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-neutral-200/70 text-neutral-700"
                >
                  <X className="h-4 w-4 stroke-[2.4]" />
                </button>
              </div>
            </div>

            {/* Passersby List */}
            <div className="mt-4 flex max-h-[340px] flex-col gap-2.5 overflow-y-auto">
              {stationVisitors.map((visitor) => {
                const alreadyFriend = friends.some(
                  (f) => f.id === visitor.visitorId
                );

                return (
                  <div
                    key={visitor.visitorId}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-3.5 shadow-2xs"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#d8e8c8] text-sm font-extrabold text-neutral-800">
                        {(visitor.name || 'T')[0].toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="truncate text-sm font-extrabold text-neutral-900">
                            {visitor.name}
                          </p>
                          <span className="flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                            <Footprints className="h-2.5 w-2.5" />
                            {(visitor.stepsToday ?? 5200).toLocaleString()}
                          </span>
                        </div>
                        <p className="truncate text-[11px] font-medium text-neutral-500">
                          {visitor.crossedAt || 'Crossed paths nearby'}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        onClick={() => {
                          setIsStationOpen(false);
                          onVisitTraveler?.(visitor);
                        }}
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-amber-100 text-amber-700 transition hover:bg-amber-200 active:scale-95"
                        title={`Visit ${visitor.name}'s Cabin`}
                      >
                        <TramFront className="h-4 w-4 stroke-[2.2]" />
                      </button>

                      <button
                        onClick={() => addFriend?.(visitor)}
                        disabled={alreadyFriend}
                        className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition active:scale-95 ${
                          alreadyFriend
                            ? 'bg-emerald-50 text-emerald-600'
                            : 'bg-neutral-900 text-white hover:bg-neutral-800'
                        }`}
                        title={alreadyFriend ? 'Added to Friends' : 'Add Friend'}
                      >
                        {alreadyFriend ? (
                          <Check className="h-4 w-4 stroke-[2.4]" />
                        ) : (
                          <UserPlus className="h-4 w-4 stroke-[2.2]" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}