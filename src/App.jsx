import { useState } from "react";
import { useGameStore } from "./store/useGameStore";
import FloatingNav from "./components/FloatingNav";
import BuildingView from './components/BuildingView';

export default function App() {
  const [activeTab, setActiveTab] = useState("building");
  const [isEditMode, setIsEditMode] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { state } = useGameStore();

  return (
    <div className="relative flex h-dvh w-screen flex-col overflow-hidden bg-[#f4f1ea] font-['Poppins',sans-serif] select-none">
      <main className="relative mx-auto flex h-full w-full flex-col overflow-hidden">
        {/* Full-Bleed Active Tab Viewport */}
        <div className="relative flex-1 overflow-hidden">
          {activeTab === "map" && (
            <div className="flex h-full items-center justify-center p-6 text-sm font-semibold text-neutral-600">
              Map Viewport
            </div>
          )}

          {activeTab === "building" && <BuildingView isEditMode={isEditMode} setIsEditMode={setIsEditMode} />}

          {activeTab === "friends" && (
            <div className="flex h-full items-center justify-center p-6 text-sm font-semibold text-neutral-600">
              Friends Viewport
            </div>
          )}
        </div>

        {!isEditMode && (
    <div className="pointer-events-none absolute inset-x-0 bottom-5 z-30 flex justify-center">
      <FloatingNav activeTab={activeTab} onSelectTab={setActiveTab} />
    </div>
  )}
      </main>
    </div>
  );
}
