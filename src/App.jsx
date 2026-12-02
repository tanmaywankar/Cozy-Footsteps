import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import FloatingNav from './components/FloatingNav';
import BuildingView from './components/BuildingView';
import FriendsView from './components/FriendsView';
import ProfileView from './components/ProfileView';
import IsoRoomCanvas from './components/IsoRoomCanvas';

const SAMPLE_FRIEND_ROOMS = [
  [
    { instanceId: 'fr_1', itemId: 'rug_oval_A', rotation: 0, col: 2, row: 2 },
    { instanceId: 'fr_2', itemId: 'bed_single_A', rotation: 0, col: 0, row: 0 },
    { instanceId: 'fr_3', itemId: 'couch_pillows', rotation: 1, col: 4, row: 1 },
    { instanceId: 'fr_4', itemId: 'cactus_medium_A', rotation: 0, col: 0, row: 4 }
  ],
  [
    { instanceId: 'fr_5', itemId: 'rug_rectangle_stripes_A', rotation: 0, col: 2, row: 2 },
    { instanceId: 'fr_6', itemId: 'bed_double_B', rotation: 0, col: 0, row: 0 },
    { instanceId: 'fr_7', itemId: 'table_low', rotation: 0, col: 2, row: 3 },
    { instanceId: 'fr_8', itemId: 'lamp_standing', rotation: 0, col: 5, row: 0 }
  ],
  [
    { instanceId: 'fr_9', itemId: 'rug_rectangle_A', rotation: 0, col: 1, row: 2 },
    { instanceId: 'fr_10', itemId: 'shelf_B_large_decorated', rotation: 0, col: 0, row: 0 },
    { instanceId: 'fr_11', itemId: 'armchair_pillows', rotation: 1, col: 3, row: 1 },
    { instanceId: 'fr_12', itemId: 'cactus_small_B', rotation: 0, col: 4, row: 4 }
  ]
];

export default function App() {
  const [activeTab, setActiveTab] = useState('building');
  const [isEditMode, setIsEditMode] = useState(false);
  const [isOwnProfileOpen, setIsOwnProfileOpen] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [visitingFriend, setVisitingFriend] = useState(null);

  const getFriendRoom = (friend) => {
    if (friend?.roomLayout && friend.roomLayout.length > 0) return friend.roomLayout;
    const hash = (friend?.name || '').length % SAMPLE_FRIEND_ROOMS.length;
    return SAMPLE_FRIEND_ROOMS[hash];
  };

  // 1. Own Profile Screen
  if (isOwnProfileOpen) {
    return (
      <div className="relative flex h-dvh w-screen flex-col overflow-hidden bg-[#efe8d8] font-['Poppins',sans-serif] select-none">
        <main className="relative mx-auto flex h-full w-full flex-col overflow-hidden">
          <ProfileView onBack={() => setIsOwnProfileOpen(false)} />
        </main>
      </div>
    );
  }

  // 2. Friend's Profile Screen (tapped player's name)
  if (selectedFriend) {
    return (
      <div className="relative flex h-dvh w-screen flex-col overflow-hidden bg-[#efe8d8] font-['Poppins',sans-serif] select-none">
        <main className="relative mx-auto flex h-full w-full flex-col overflow-hidden">
          <ProfileView
            profileUser={selectedFriend}
            onBack={() => setSelectedFriend(null)}
          />
        </main>
      </div>
    );
  }

  // 3. Visiting Friend's House (tapped train icon)
  if (visitingFriend) {
    return (
      <div className="relative flex h-dvh w-screen flex-col overflow-hidden bg-[#efe8d8] font-['Poppins',sans-serif] select-none">
        <main className="relative mx-auto flex h-full w-full flex-col overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 mx-auto flex max-w-[540px] items-center justify-between p-4">
            <button
              onClick={() => setVisitingFriend(null)}
              className="pointer-events-auto flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-extrabold text-neutral-800 shadow-md transition active:scale-95"
            >
              <ArrowLeft className="h-4 w-4 stroke-[2.4]" />
              {visitingFriend.name}&apos;s House
            </button>
          </div>

          <div className="relative flex-1 overflow-hidden">
            <IsoRoomCanvas
              placedItems={getFriendRoom(visitingFriend)}
              isEditMode={false}
            />
          </div>
        </main>
      </div>
    );
  }

  // 4. Main Tabbed App (Map / Home / Friends)
  return (
    <div className="relative flex h-dvh w-screen flex-col overflow-hidden bg-[#efe8d8] font-['Poppins',sans-serif] select-none">
      <main className="relative mx-auto flex h-full w-full flex-col overflow-hidden">
        <div className="relative flex-1 overflow-hidden">
          {activeTab === 'map' && (
            <div className="flex h-full flex-col items-center justify-center gap-3 bg-[#cfe4b4] p-6 text-center">
              <p className="text-base font-extrabold text-neutral-800">
                Town Map Coming Soon
              </p>
              <button
                onClick={() => setIsOwnProfileOpen(true)}
                className="cursor-pointer rounded-full bg-white px-4 py-2 text-xs font-bold text-neutral-800 shadow-md transition active:scale-95"
              >
                Open Traveler Profile
              </button>
            </div>
          )}

          {activeTab === 'building' && (
            <BuildingView
              isEditMode={isEditMode}
              setIsEditMode={setIsEditMode}
            />
          )}

          {activeTab === 'friends' && (
            <FriendsView
              onOpenProfile={() => setIsOwnProfileOpen(true)}
              onSelectFriend={(friend) => setSelectedFriend(friend)}
              onVisitFriend={(friend) => setVisitingFriend(friend)}
            />
          )}
        </div>

        {!isEditMode && (
          <div className="pointer-events-none absolute inset-x-0 bottom-5 z-30 flex justify-center">
            <FloatingNav
              activeTab={activeTab}
              onSelectTab={(tab) => {
                setIsEditMode(false);
                setActiveTab(tab);
              }}
            />
          </div>
        )}
      </main>
    </div>
  );
}