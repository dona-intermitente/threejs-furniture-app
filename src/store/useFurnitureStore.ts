import { create } from "zustand";

interface FurnitureState {
  selectedColor: string;
  setSelectedColor: (color: string) => void;
  resetCamera: boolean;
  triggerResetCamera: () => void;
}

export const useFurnitureStore = create<FurnitureState>((set) => ({
  selectedColor: "#E65100",
  setSelectedColor: (color) => set({ selectedColor: color }),
  resetCamera: false,
  triggerResetCamera: () =>
    set((state) => ({ resetCamera: !state.resetCamera })),
}));
