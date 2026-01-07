import { create } from "zustand";

// 예시 스토어 인터페이스
interface StoreState {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

/**
 * 예시 Zustand 스토어
 * 필요에 따라 수정하거나 새로운 스토어를 생성하세요
 */
export const useStore = create<StoreState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));
