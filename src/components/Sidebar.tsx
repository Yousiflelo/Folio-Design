import React from 'react';
import { useStore, ItemType } from '../store';
import { Monitor, MonitorSpeaker, Armchair, Table, Leaf, AlignHorizontalSpaceAround, Square } from 'lucide-react';

const ITEM_TYPES: { type: ItemType; label: string; icon: React.ReactNode; category: string }[] = [
  { type: 'table', label: 'Desk', icon: <Table size={20} />, category: 'Basics' },
  { type: 'chair', label: 'Gaming Chair', icon: <Armchair size={20} />, category: 'Basics' },
  { type: 'rug', label: 'Rug', icon: <Square size={20} />, category: 'Basics' },
  { type: 'monitor', label: 'Monitor', icon: <Monitor size={20} />, category: 'Tech' },
  { type: 'pc', label: 'PC Case', icon: <MonitorSpeaker size={20} />, category: 'Tech' },
  { type: 'plant', label: 'Plant', icon: <Leaf size={20} />, category: 'Decor' },
  { type: 'shelf', label: 'Shelf', icon: <AlignHorizontalSpaceAround size={20} />, category: 'Decor' },
];

export const Sidebar = () => {
  const addItem = useStore((state) => state.addItem);

  const categories = Array.from(new Set(ITEM_TYPES.map(item => item.category)));

  return (
    <div className="w-64 bg-gray-900 border-r border-gray-800 p-4 flex flex-col gap-6 overflow-y-auto">
      <div>
        <h2 className="text-xl font-bold text-white mb-1">Asset Library</h2>
        <p className="text-sm text-gray-400">Click to add to scene</p>
      </div>

      {categories.map(category => (
        <div key={category}>
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            {category}
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {ITEM_TYPES.filter(item => item.category === category).map((item) => (
              <button
                key={item.type}
                onClick={() => addItem(item.type)}
                className="flex flex-col items-center justify-center p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors border border-gray-700 hover:border-gray-500 group"
              >
                <div className="text-gray-400 group-hover:text-white mb-2">
                  {item.icon}
                </div>
                <span className="text-xs text-gray-300 group-hover:text-white font-medium">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
