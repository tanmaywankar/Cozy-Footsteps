import { useState } from 'react';
import { useGameStore } from './store/useGameStore';
import FloatingNav from './components/FloatingNav';

export default function App() {
  const [activeTab, setActiveTab] = useState('building');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { state } = useGameStore();

  return (
    <div className="flex h-dvh w-screen items-center justify-center overflow-hidden bg-neutral-200 p-0 sm:p-4 font-['Poppins',sans-serif] select-none">
      <main className="relative flex h-full max-h-[844px] w-full max-w-[430px] flex-col overflow-hidden bg-[#F7F8FA] sm:rounded-3xl sm:shadow-xl">
        {/* Full-Bleed Active Tab Viewport */}
        <div className="relative flex-1 overflow-hidden">
          {activeTab === 'map' && (
            <div className="flex h-full items-center justify-center p-6 text-sm font-semibold text-neutral-600">
              Map Viewport
            </div>
          )}

          {activeTab === 'building' && (
            <div className="flex h-full items-center justify-center p-6 text-sm font-semibold text-neutral-600">
              Isometric Building Viewport
            </div>
          )}

          {activeTab === 'friends' && (
            <div className="flex h-full items-center justify-center p-6 text-sm font-semibold text-neutral-600">
              Friends Viewport
            </div>
          )}
        </div>

        {/* Floating 3-Icon Nav Pill */}
        <div className="pointer-events-none absolute inset-x-0 bottom-5 z-30 flex justify-center">
          <FloatingNav activeTab={activeTab} onSelectTab={setActiveTab} />
        </div>
      </main>
    </div>
  );
}