import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface RecentlyViewedStore {
    productIds: string[];
    addProduct: (productId: string) => void;
    clearProducts: () => void;
}

const MAX_RECENTLY_VIEWED = 12;

export const useRecentlyViewedStore = create<RecentlyViewedStore>()(
    persist(
        (set) => ({
            productIds: [],
            addProduct: (productId) =>
                set((state) => {
                    const filtered = state.productIds.filter((id) => id !== productId);
                    return {
                        productIds: [productId, ...filtered].slice(0, MAX_RECENTLY_VIEWED),
                    };
                }),
            clearProducts: () => set({ productIds: [] }),
        }),
        { name: 'belle-recently-viewed' }
    )
);
