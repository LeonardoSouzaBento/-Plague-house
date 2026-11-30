import { create } from 'zustand';

export type GameSceneId =
  | 'world'
  | 'hauntings'
  | 'missions'
  | 'inventory'
  | 'settings';

export type GraphicsQuality = 'balanced' | 'high';
export type SkyPresetId = 'sunset' | 'dawn' | 'clearDay' | 'cloudyDay' | 'night';

interface GameStoreState {
  activeScene: GameSceneId;
  isDrawerOpen: boolean;
  showDebugHud: boolean;
  soundEnabled: boolean;
  graphicsQuality: GraphicsQuality;
  skyPreset: SkyPresetId;
  unlockedHauntingIds: string[];
  setActiveScene: (scene: GameSceneId) => void;
  setDrawerOpen: (open: boolean) => void;
  toggleDrawer: () => void;
  setShowDebugHud: (visible: boolean) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setGraphicsQuality: (quality: GraphicsQuality) => void;
  setSkyPreset: (preset: SkyPresetId) => void;
  unlockHaunting: (id: string) => void;
}

export const useGameStore = create<GameStoreState>((set) => ({
  activeScene: 'world',
  isDrawerOpen: false,
  showDebugHud: true,
  soundEnabled: true,
  graphicsQuality: 'balanced',
  skyPreset: 'sunset',
  unlockedHauntingIds: ['sombra-do-limiar', 'lampejo-errante'],

  setActiveScene: (activeScene) =>
    set({ activeScene, isDrawerOpen: false }),
  setDrawerOpen: (isDrawerOpen) => set({ isDrawerOpen }),
  toggleDrawer: () =>
    set((state) => ({ isDrawerOpen: !state.isDrawerOpen })),
  setShowDebugHud: (showDebugHud) => set({ showDebugHud }),
  setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
  setGraphicsQuality: (graphicsQuality) => set({ graphicsQuality }),
  setSkyPreset: (skyPreset) => set({ skyPreset }),
  unlockHaunting: (id) =>
    set((state) =>
      state.unlockedHauntingIds.includes(id)
        ? state
        : { unlockedHauntingIds: [...state.unlockedHauntingIds, id] }
    ),
}));
