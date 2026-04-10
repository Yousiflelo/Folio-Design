import React, { useState } from 'react';
import { useStore } from '../store';
import { Camera, Share2, Check, Box } from 'lucide-react';

export const Header = () => {
  const [copied, setCopied] = useState(false);

  const handleExportImage = () => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = 'my-3d-room.png';
      link.href = url;
      link.click();
    }
  };

  const handleShareLink = () => {
    const state = useStore.getState();
    const data = {
      items: state.items,
      roomSettings: state.roomSettings
    };
    const encoded = btoa(JSON.stringify(data));
    const url = `${window.location.origin}${window.location.pathname}#${encoded}`;
    
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <header className="h-14 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <Box size={18} className="text-white" />
        </div>
        <h1 className="text-white font-bold text-lg tracking-tight">Folio Design</h1>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={handleExportImage}
          className="flex items-center gap-2 px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-md transition-colors text-sm font-medium border border-gray-700"
        >
          <Camera size={16} />
          Export Image
        </button>
        <button
          onClick={handleShareLink}
          className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md transition-colors text-sm font-medium"
        >
          {copied ? <Check size={16} /> : <Share2 size={16} />}
          {copied ? 'Copied!' : 'Share Link'}
        </button>
      </div>
    </header>
  );
};
