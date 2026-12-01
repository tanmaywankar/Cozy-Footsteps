import { MapPlus, HouseHeart, NotebookTabs } from 'lucide-react';

export default function FloatingNav({ activeTab, onSelectTab }) {
  const tabs = [
    { id: 'map', icon: MapPlus, label: 'Map' },
    { id: 'building', icon: HouseHeart, label: 'Home' },
    { id: 'friends', icon: NotebookTabs, label: 'Friends' }
  ];

  return (
    <nav className="pointer-events-auto flex items-center gap-[30px] rounded-full border border-slate-200 bg-white p-[5px] shadow-lg">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onSelectTab(tab.id)}
            aria-label={tab.label}
            className={`flex h-[53px] w-[53px] cursor-pointer items-center justify-center rounded-full transition active:scale-95 ${
              isActive
                ? 'bg-neutral-200/80 text-neutral-900'
                : 'text-neutral-600 hover:bg-neutral-100'
            }`}
          >
            <Icon className="h-6 w-6 stroke-2" />
          </button>
        );
      })}
    </nav>
  );
}