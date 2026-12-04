import { useState } from 'react';
import {
  ArrowLeft,
  SlidersHorizontal,
  IdCard,
  Pencil,
  Wallet,
  Flame,
  Footprints,
  Timer,
  TowerControl,
  Users,
  Play
} from 'lucide-react';
import { useGameStore } from '../store/useGameStore';

export default function ProfileView({ profileUser = null, onBack }) {
  const { state, updateProfile, addSteps } = useGameStore();
  const isOwnProfile = !profileUser;
  const user = profileUser || state?.user || {};

  const [isEditingBio, setIsEditingBio] = useState(false);
  const [nameInput, setNameInput] = useState(user.name || '');
  const [bioInput, setBioInput] = useState(user.bio || '');
  const [isEditingTown, setIsEditingTown] = useState(false);
  const [townInput, setTownInput] = useState(user.townName || '');

  const todaySteps = user.todaySteps ?? user.stats?.todaySteps ?? 0;
  const totalSteps = user.totalSteps ?? user.stats?.totalSteps ?? 0;
  const streakDays = user.streakDays ?? user.stats?.streakDays ?? 1;
  const totalKm = Math.round(totalSteps * 0.00075);

  const handleSaveProfile = () => {
    updateProfile?.({
      name: nameInput.trim() || user.name,
      bio: bioInput.trim()
    });
    setIsEditingBio(false);
  };

  const handleSaveTown = () => {
    updateProfile?.({
      townName: townInput.trim() || user.townName
    });
    setIsEditingTown(false);
  };

  const handleSimulateRun = () => {
    if (typeof addSteps === 'function') {
      addSteps(1000);
      return;
    }
    updateProfile?.({
      todaySteps: todaySteps + 1000,
      totalSteps: totalSteps + 1000,
      coins: (user.coins ?? 3000) + 100
    });
  };

  return (
    <div className="flex h-full w-full flex-col bg-white">
      {/* Top Header Bar */}
      <div className="mx-auto flex w-full max-w-[540px] items-center justify-between px-5 py-3.5">
        <button
          onClick={() => onBack?.()}
          aria-label="Back"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-neutral-800 transition hover:bg-neutral-100 active:scale-95"
        >
          <ArrowLeft className="h-5 w-5 stroke-[2.2]" />
        </button>

        <h1 className="text-[17px] font-semibold text-neutral-900">
          {user.name || 'Momtook'}
        </h1>

        {isOwnProfile ? (
          <button
            aria-label="Settings"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-neutral-800 transition hover:bg-neutral-100 active:scale-95"
          >
            <SlidersHorizontal className="h-5 w-5 stroke-[2]" />
          </button>
        ) : (
          <div className="w-9" />
        )}
      </div>

      {/* Scrollable Body */}
      <div className="mx-auto w-full max-w-[540px] flex-1 overflow-y-auto px-5 pb-10">
        {/* Hero Banner + Overlapping Avatar */}
        <div className="relative">
          <div className="relative h-56 w-full overflow-hidden rounded-[26px] bg-gradient-to-b from-[#d8efc2] via-[#b8df98] to-[#98cd78]">
            {/* Placeholder soft hills */}
            <div className="absolute -bottom-6 -left-6 h-28 w-44 rounded-full bg-[#87be68]/60" />
            <div className="absolute -right-6 -bottom-8 h-32 w-48 rounded-full bg-[#7cb35d]/60" />

            {/* Bottom-Right Passport Card Button */}
            <button
              aria-label="Passport Card"
              className="absolute right-3.5 bottom-3.5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-neutral-800 shadow-md transition active:scale-95"
            >
              <IdCard className="h-5 w-5 stroke-[1.8]" />
            </button>
          </div>

          {/* Bottom-Left Overlapping Circular Avatar */}
          <div className="absolute -bottom-8 left-4 flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-[#d8e8c8] text-3xl font-extrabold text-neutral-800 shadow-md">
            {(user.name || 'M')[0].toUpperCase()}
          </div>
        </div>

        {/* Edit Pill Row (Own Profile Only) */}
        <div className="mt-3 flex min-h-[34px] justify-end">
          {isOwnProfile && (
            <button
              onClick={() => {
                setNameInput(user.name || '');
                setBioInput(user.bio || '');
                setIsEditingBio((prev) => !prev);
              }}
              className="flex cursor-pointer items-center gap-1.5 rounded-full bg-neutral-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-neutral-800 active:scale-95"
            >
              <Pencil className="h-3.5 w-3.5 stroke-[2.2]" />
              Edit
            </button>
          )}
        </div>

        {/* Name, Bio & Wallet Pill */}
        <div className="mt-2 flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            {isEditingBio ? (
              <div className="flex flex-col gap-2 rounded-2xl border border-neutral-200 p-3">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Display name"
                  className="rounded-lg border border-neutral-200 px-2.5 py-1.5 text-sm font-bold text-neutral-900 outline-none"
                />
                <input
                  type="text"
                  value={bioInput}
                  onChange={(e) => setBioInput(e.target.value)}
                  placeholder="Short bio"
                  className="rounded-lg border border-neutral-200 px-2.5 py-1.5 text-xs text-neutral-700 outline-none"
                />
                <button
                  onClick={handleSaveProfile}
                  className="self-end rounded-full bg-neutral-900 px-3.5 py-1 text-xs font-semibold text-white"
                >
                  Save
                </button>
              </div>
            ) : (
              <>
                <h2 className="truncate text-[22px] font-extrabold text-neutral-900 leading-tight">
                  {user.name || 'Momtook'}
                </h2>
                <p className="mt-0.5 text-xs font-medium text-neutral-500">
                  {user.bio || 'Tom Nook took all my savings'}
                </p>
              </>
            )}
          </div>

          {isOwnProfile && (
            <div className="flex shrink-0 items-center gap-2 rounded-full border border-neutral-300 bg-white px-3.5 py-1.5">
              <Wallet className="h-4 w-4 text-neutral-500 stroke-[1.8]" />
              <span className="text-xs font-bold text-neutral-800">
                {(user.coins ?? 25000).toLocaleString()}
              </span>
            </div>
          )}
        </div>

        {/* Stats Section */}
        <div className="mt-6">
          <div className="mb-2.5 flex items-center justify-between">
            <h3 className="text-sm font-bold text-neutral-900">Stats</h3>

            {isOwnProfile && (
              <button
                onClick={handleSimulateRun}
                className="flex cursor-pointer items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-600 active:scale-95"
              >
                <Play className="h-3 w-3 fill-current" />
                Run (+1,000 steps)
              </button>
            )}
          </div>

          {/* 3-Column Metrics */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="flex flex-col items-center rounded-2xl border border-neutral-200 bg-white px-2 py-3 text-center">
              <div className="flex items-center gap-1 text-[10px] font-medium text-neutral-500">
                <Flame className="h-3.5 w-3.5 text-amber-500 stroke-[2]" />
                Current Streak
              </div>
              <span className="my-1.5 text-lg font-extrabold text-neutral-900">
                {streakDays}
              </span>
              <span className="text-[10px] font-medium text-neutral-500">
                Days
              </span>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-neutral-200 bg-white px-2 py-3 text-center">
              <div className="flex items-center gap-1 text-[10px] font-medium text-neutral-500">
                <Footprints className="h-3.5 w-3.5 text-sky-500 stroke-[2]" />
                Today&apos;s steps
              </div>
              <span className="my-1.5 text-lg font-extrabold text-neutral-900">
                {todaySteps.toLocaleString()}
              </span>
              <span className="text-[10px] font-medium text-neutral-500">
                Steps
              </span>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-neutral-200 bg-white px-2 py-3 text-center">
              <div className="flex items-center gap-1 text-[10px] font-medium text-neutral-500">
                <Timer className="h-3.5 w-3.5 text-emerald-500 stroke-[2]" />
                Total walked
              </div>
              <span className="my-1.5 text-lg font-extrabold text-neutral-900">
                {totalKm}
              </span>
              <span className="text-[10px] font-medium text-neutral-500">
                Kilometers
              </span>
            </div>
          </div>

          {/* 2-Column Town Name & Joined On */}
          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            <div className="relative flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-3.5 py-3">
              <TowerControl className="h-7 w-7 shrink-0 text-emerald-500 stroke-[1.7]" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-neutral-900">Town Name</p>
                {isEditingTown ? (
                  <input
                    type="text"
                    value={townInput}
                    onChange={(e) => setTownInput(e.target.value)}
                    onBlur={handleSaveTown}
                    onKeyDown={(e) => e.key === 'Enter' && handleSaveTown()}
                    autoFocus
                    className="mt-0.5 w-full rounded border border-neutral-300 px-1.5 py-0.5 text-[11px] text-neutral-800 outline-none"
                  />
                ) : (
                  <p className="truncate text-[11px] font-medium text-neutral-500">
                    {user.townName || 'Cedar Hollow'}
                  </p>
                )}
              </div>
              {isOwnProfile && (
                <button
                  onClick={() => {
                    setTownInput(user.townName || '');
                    setIsEditingTown((prev) => !prev);
                  }}
                  aria-label="Edit Town Name"
                  className="absolute top-2.5 right-2.5 cursor-pointer text-neutral-400 hover:text-neutral-700"
                >
                  <Pencil className="h-3.5 w-3.5 stroke-[2]" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-3.5 py-3">
              <Users className="h-7 w-7 shrink-0 text-sky-400 stroke-[1.7]" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-neutral-900">Joined On</p>
                <p className="truncate text-[11px] font-medium text-neutral-500">
                  {user.joinedAt || 'Nov 2026'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements Section */}
        <div className="mt-6">
          <h3 className="mb-2.5 text-sm font-bold text-neutral-900">
            Achievements
          </h3>
          <div className="min-h-[104px] w-full rounded-2xl border border-neutral-200 bg-white p-4" />
        </div>
      </div>
    </div>
  );
}