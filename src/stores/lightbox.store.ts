import { create } from "zustand";

interface LightboxState {
  activeIndex: number | null;
  open: (index: number) => void;
  close: () => void;
  prev: () => void;
  next: () => void;
  totalPhotos: number;
  setTotal: (total: number) => void;
}

export const useLightboxStore = create<LightboxState>((set, get) => ({
  activeIndex: null,
  totalPhotos: 0,
  open: (index) => set({ activeIndex: index }),
  close: () => set({ activeIndex: null }),
  setTotal: (total) => set({ totalPhotos: total }),
  prev: () => {
    const { activeIndex, totalPhotos } = get();
    if (activeIndex === null) return;
    set({ activeIndex: (activeIndex - 1 + totalPhotos) % totalPhotos });
  },
  next: () => {
    const { activeIndex, totalPhotos } = get();
    if (activeIndex === null) return;
    set({ activeIndex: (activeIndex + 1) % totalPhotos });
  },
}));
