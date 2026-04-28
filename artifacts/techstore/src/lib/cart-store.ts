import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';

interface CartState {
  sessionId: string;
  count: number;
  setCount: (count: number) => void;
  resetSession: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      sessionId: uuidv4(),
      count: 0,
      setCount: (count) => set({ count }),
      resetSession: () => set({ sessionId: uuidv4(), count: 0 }),
    }),
    {
      name: 'ts_session_storage',
    }
  )
);

export const getSessionId = () => useCartStore.getState().sessionId;

export const useCartCount = () => useCartStore((state) => state.count);
