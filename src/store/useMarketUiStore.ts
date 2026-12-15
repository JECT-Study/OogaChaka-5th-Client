import { create } from 'zustand';

export type ParentMarketTab = 'products' | 'purchases';

interface MarketUiState {
  activeTab: ParentMarketTab;
  setActiveTab: (tab: ParentMarketTab) => void;
}

export const useMarketUiStore = create<MarketUiState>((set) => ({
  activeTab: 'products',
  setActiveTab: (activeTab) => set({ activeTab }),
}));
