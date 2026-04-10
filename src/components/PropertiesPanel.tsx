import React from 'react';
import { useStore } from '../store';
import { Trash2, X } from 'lucide-react';

export const PropertiesPanel = () => {
  const selectedId = useStore((state) => state.selectedId);
  const items = useStore((state) => state.items);
  const updateItem = useStore((state) => state.updateItem);
  const removeItem = useStore((state) => state.removeItem);
  const selectItem = useStore((state) => state.selectItem);

  const selectedItem = items.find(item => item.id === selectedId);

  if (!selectedItem) {
    return (
      <div className="w-72 bg-gray-900 border-l border-gray-800 p-6 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mb-4">
          <div className="w-8 h-8 border-2 border-dashed border-gray-500 rounded-sm" />
        </div>
        <h3 className="text-gray-300 font-medium mb-2">No Item Selected</h3>
        <p className="text-sm text-gray-500">Click on an item in the 3D view to edit its properties.</p>
      </div>
    );
  }

  const hasRGB = selectedItem.type === 'monitor' || selectedItem.type === 'pc';

  return (
    <div className="w-72 bg-gray-900 border-l border-gray-800 p-4 flex flex-col gap-6 overflow-y-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-white capitalize">{selectedItem.type} Properties</h2>
        <button 
          onClick={() => selectItem(null)}
          className="p-1 text-gray-400 hover:text-white hover:bg-gray-800 rounded"
        >
          <X size={18} />
        </button>
      </div>

      <div className="space-y-4">
        {/* Shape Style */}
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">Shape Style</label>
          <div className="flex gap-2">
            {[0, 1, 2].map((v) => (
              <button
                key={v}
                onClick={() => updateItem(selectedItem.id, { variant: v })}
                className={`flex-1 py-1.5 text-xs font-medium rounded border transition-colors ${
                  (selectedItem.variant || 0) === v 
                    ? 'bg-indigo-600 border-indigo-500 text-white' 
                    : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-700 hover:text-gray-200'
                }`}
              >
                Style {v + 1}
              </button>
            ))}
          </div>
        </div>
        
        <div className="h-px bg-gray-800 my-4" />

        {/* Color */}
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">Base Color</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={selectedItem.color}
              onChange={(e) => updateItem(selectedItem.id, { color: e.target.value })}
              className="w-8 h-8 rounded cursor-pointer bg-transparent border-0 p-0"
            />
            <span className="text-sm text-gray-300 uppercase font-mono">{selectedItem.color}</span>
          </div>
        </div>

        {/* RGB Settings */}
        {hasRGB && (
          <>
            <div className="h-px bg-gray-800 my-4" />
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1.5">RGB Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={selectedItem.emissiveColor || '#000000'}
                  onChange={(e) => updateItem(selectedItem.id, { emissiveColor: e.target.value })}
                  className="w-8 h-8 rounded cursor-pointer bg-transparent border-0 p-0"
                />
                <span className="text-sm text-gray-300 uppercase font-mono">{selectedItem.emissiveColor}</span>
              </div>
            </div>
            
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1.5">
                RGB Intensity: {selectedItem.emissiveIntensity?.toFixed(1)}
              </label>
              <input
                type="range"
                min="0"
                max="5"
                step="0.1"
                value={selectedItem.emissiveIntensity || 0}
                onChange={(e) => updateItem(selectedItem.id, { emissiveIntensity: parseFloat(e.target.value) })}
                className="w-full accent-indigo-500"
              />
            </div>
          </>
        )}

        <div className="h-px bg-gray-800 my-4" />

        {/* Transform Info (Read-only for now, controlled by TransformControls) */}
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-2">Position</label>
          <div className="grid grid-cols-3 gap-2">
            {['X', 'Y', 'Z'].map((axis, i) => (
              <div key={axis} className="bg-gray-800 rounded px-2 py-1.5">
                <span className="text-xs text-gray-500 mr-1">{axis}</span>
                <span className="text-sm text-gray-300 font-mono">
                  {selectedItem.position[i].toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4">
          <button
            onClick={() => removeItem(selectedItem.id)}
            className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-red-900/30 text-red-400 hover:bg-red-900/50 hover:text-red-300 rounded-lg transition-colors border border-red-900/50"
          >
            <Trash2 size={16} />
            <span className="text-sm font-medium">Delete Item</span>
          </button>
        </div>
      </div>
    </div>
  );
};
