import { useState } from 'react';
import { Search, User, TramFront } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';

export default function FriendsView({
  onOpenProfile,
  onSelectFriend,
  onVisitFriend,
  visitingFriendId = null
}) {
  const { state } = useGameStore();
  const [isSearching, setIsSearching] = useState(false);
  const [query, setQuery] = useState('');
  const [activeTrainId, setActiveTrainId] = useState(visitingFriendId);

  const friends = state?.friends || [];
  const filtered = query.trim()
    ? friends.filter((f) =>
        (f.name || '').toLowerCase().includes(query.trim().toLowerCase())
      )
    : friends;

  return (
    <div className="flex h-full w-full flex-col bg-white">
      {/* Chunkier Top Header Bar */}
      <div className="mx-auto flex w-full max-w-[540px] items-center justify-between border-b border-neutral-200 px-5 py-4">
        <button
          onClick={() => {
            setIsSearching((prev) => !prev);
            setQuery('');
          }}
          aria-label="Search Friends"
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-neutral-600 transition hover:bg-neutral-100 active:scale-95"
        >
          <Search className="h-6 w-6 stroke-[2]" />
        </button>

        {isSearching ? (
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search friends..."
            autoFocus
            className="mx-3 flex-1 rounded-full bg-neutral-100 px-4 py-2 text-base font-medium text-neutral-900 outline-none"
          />
        ) : (
          <h1 className="text-[20px] font-bold text-neutral-900">
            Friends
          </h1>
        )}

        <button
          onClick={() => onOpenProfile?.()}
          aria-label="Open Profile"
          className="flex h-12 w-12 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-neutral-300 bg-[#d8e8c8] text-sm font-extrabold text-neutral-800 transition active:scale-95"
        >
          {(state?.user?.name || 'M')[0].toUpperCase()}
        </button>
      </div>

      {/* Chunkier Friends List */}
      <div className="mx-auto w-full max-w-[540px] flex-1 overflow-y-auto px-5 pt-3 pb-32">
        <div className="flex flex-col gap-1">
          {filtered.map((friend) => {
            const isTrainActive = activeTrainId === friend.id;

            return (
              <div
                key={friend.id}
                className="flex items-center justify-between py-3.5"
              >
                {/* Clicking player's avatar/name opens their profile */}
                <button
                  onClick={() => onSelectFriend?.(friend)}
                  className="flex min-w-0 flex-1 cursor-pointer items-center gap-4 text-left transition active:opacity-75"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-neutral-200/90 text-neutral-700">
                    <User className="h-7 w-7 stroke-[1.75]" />
                  </div>
                  <span className="truncate text-[17px] font-medium text-neutral-900">
                    {friend.name}
                  </span>
                </button>

                {/* Clicking train icon turns it white on black bg and visits their house */}
                <button
                  onClick={() => {
                    setActiveTrainId(friend.id);
                    onVisitFriend?.(friend);
                  }}
                  aria-label={`Visit ${friend.name}`}
                  className={`flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full transition active:scale-95 ${
                    isTrainActive
                      ? 'bg-neutral-900 text-white'
                      : 'bg-neutral-200/90 text-neutral-700 hover:bg-neutral-300/90'
                  }`}
                >
                  <TramFront className="h-6 w-6 stroke-[1.85]" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}