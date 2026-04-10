import React, { useEffect } from 'react';
import { Scene } from './components/Scene';
import { Sidebar } from './components/Sidebar';
import { PropertiesPanel } from './components/PropertiesPanel';
import { Header } from './components/Header';
import { useStore } from './store';

export default function App() {
  const loadState = useStore((state) => state.loadState);

  useEffect(() => {
    // Check for shared state in URL hash
    if (window.location.hash) {
      try {
        const hashData = window.location.hash.slice(1); // remove '#'
        const decoded = JSON.parse(atob(hashData));
        if (decoded.items && decoded.roomSettings) {
          loadState(decoded);
        }
      } catch (e) {
        console.error("Failed to load state from URL", e);
      }
    }
  }, [loadState]);

  return (
    <div className="flex flex-col h-screen w-full bg-black overflow-hidden font-sans">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 relative">
          <Scene />
        </main>
        <PropertiesPanel />
      </div>
    </div>
  );
}
