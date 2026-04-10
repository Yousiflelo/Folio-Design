import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

export type ItemType = 'table' | 'monitor' | 'pc' | 'chair' | 'plant' | 'shelf' | 'rug';

export interface SceneItem {
  id: string;
  type: ItemType;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: string;
  emissiveColor?: string;
  emissiveIntensity?: number;
  variant?: number;
}

interface AppState {
  items: SceneItem[];
  selectedId: string | null;
  roomSettings: {
    floorColor: string;
    wallColor: string;
    ambientIntensity: number;
  };
  addItem: (type: ItemType) => void;
  updateItem: (id: string, updates: Partial<SceneItem>) => void;
  removeItem: (id: string) => void;
  selectItem: (id: string | null) => void;
  setRoomSettings: (settings: Partial<AppState['roomSettings']>) => void;
  loadState: (state: Pick<AppState, 'items' | 'roomSettings'>) => void;
}

const defaultItems: SceneItem[] = [
  {
    id: uuidv4(),
    type: 'table',
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    scale: [1, 1, 1],
    color: '#3d2314',
  }
];

export const useStore = create<AppState>((set) => ({
  items: defaultItems,
  selectedId: null,
  roomSettings: {
    floorColor: '#1a1a1a',
    wallColor: '#2a2a2a',
    ambientIntensity: 0.5,
  },
  addItem: (type) => set((state) => {
    const newItem: SceneItem = {
      id: uuidv4(),
      type,
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      color: type === 'monitor' || type === 'pc' ? '#222222' : '#ffffff',
      emissiveColor: type === 'monitor' || type === 'pc' ? '#8a2be2' : undefined,
      emissiveIntensity: type === 'monitor' || type === 'pc' ? 2 : 0,
      variant: 0,
    };
    return {
      items: [...state.items, newItem],
      selectedId: newItem.id
    };
  }),
  updateItem: (id, updates) => set((state) => ({
    items: state.items.map(item => item.id === id ? { ...item, ...updates } : item)
  })),
  removeItem: (id) => set((state) => ({
    items: state.items.filter(item => item.id !== id),
    selectedId: state.selectedId === id ? null : state.selectedId
  })),
  selectItem: (id) => set({ selectedId: id }),
  setRoomSettings: (settings) => set((state) => ({
    roomSettings: { ...state.roomSettings, ...settings }
  })),
  loadState: (newState) => set({ items: newState.items, roomSettings: newState.roomSettings, selectedId: null })
}));
