import { create } from 'zustand';

export type ViewMode = 'heliocentric' | 'geocentric' | 'comparative';
export type SpeedMode = 'slow' | 'normal' | 'fast';
export type SelectedElement = 'sun' | 'earth' | 'mercury' | 'venus' | 'mars' | 'jupiter' | 'saturn' | 'fixed-stars' | 'empty-point' | null;

interface LayerVisibility {
  orbits: boolean;
  fixedStars: boolean;
  trajectories: boolean;
  epicycles: boolean;
  labels: boolean;
}

interface CosmologyState {
  // Time control
  time: number;
  isPlaying: boolean;
  speed: SpeedMode;
  
  // View control
  viewMode: ViewMode;
  
  // Selection
  selectedElement: SelectedElement;
  
  // Layer visibility
  layers: LayerVisibility;
  
  // Zoom (for canvas)
  zoom: number;
  
  // Actions
  setTime: (time: number) => void;
  incrementTime: (delta: number) => void;
  togglePlay: () => void;
  setSpeed: (speed: SpeedMode) => void;
  setViewMode: (mode: ViewMode) => void;
  setSelectedElement: (element: SelectedElement) => void;
  toggleLayer: (layer: keyof LayerVisibility) => void;
  setZoom: (zoom: number) => void;
  reset: () => void;
}

const SPEED_MULTIPLIERS: Record<SpeedMode, number> = {
  slow: 0.5,
  normal: 1,
  fast: 3,
};

const INITIAL_LAYERS: LayerVisibility = {
  orbits: true,
  fixedStars: true,
  trajectories: false,
  epicycles: false,
  labels: true,
};

export const useCosmologyStore = create<CosmologyState>((set) => ({
  // Initial state
  time: 0,
  isPlaying: false,
  speed: 'normal',
  viewMode: 'heliocentric',
  selectedElement: null,
  layers: INITIAL_LAYERS,
  zoom: 1,
  
  // Actions
  setTime: (time) => set({ time }),
  
  incrementTime: (delta) => set((state) => ({
    time: state.time + delta * SPEED_MULTIPLIERS[state.speed],
  })),
  
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  
  setSpeed: (speed) => set({ speed }),
  
  setViewMode: (viewMode) => set({ viewMode }),
  
  setSelectedElement: (selectedElement) => set({ selectedElement }),
  
  toggleLayer: (layer) => set((state) => ({
    layers: { ...state.layers, [layer]: !state.layers[layer] },
  })),
  
  setZoom: (zoom) => set({ zoom: Math.max(0.5, Math.min(2, zoom)) }),
  
  reset: () => set({
    time: 0,
    isPlaying: false,
    speed: 'normal',
    selectedElement: null,
    layers: INITIAL_LAYERS,
    zoom: 1,
  }),
}));

// Selector hooks for performance
export const useTimeState = () => useCosmologyStore((state) => ({
  time: state.time,
  isPlaying: state.isPlaying,
  speed: state.speed,
}));

export const useViewMode = () => useCosmologyStore((state) => state.viewMode);
export const useSelectedElement = () => useCosmologyStore((state) => state.selectedElement);
export const useLayers = () => useCosmologyStore((state) => state.layers);
