import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItemType } from '@/types';

interface CartStore {
    items: CartItemType[];
    isOpen: boolean;
    setItems: (items: CartItemType[]) => void;
    addItem: (item: CartItemType) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
    toggleCart: () => void;
    openCart: () => void;
    closeCart: () => void;
    totalItems: () => number;
    subtotal: () => number;
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            isOpen: false,
            setItems: (items) => set({ items }),
            addItem: (item) =>
                set((state) => {
                    const existing = state.items.find(
                        (i) => i.productId === item.productId && i.variant === item.variant
                    );
                    if (existing) {
                        return {
                            items: state.items.map((i) =>
                                i.id === existing.id
                                    ? { ...i, quantity: i.quantity + item.quantity }
                                    : i
                            ),
                        };
                    }
                    return { items: [...state.items, item] };
                }),
            removeItem: (id) =>
                set((state) => ({
                    items: state.items.filter((i) => i.id !== id),
                })),
            updateQuantity: (id, quantity) =>
                set((state) => ({
                    items: state.items.map((i) => (i.id === id ? { ...i, quantity } : i)),
                })),
            clearCart: () => set({ items: [] }),
            toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
            openCart: () => set({ isOpen: true }),
            closeCart: () => set({ isOpen: false }),
            totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
            subtotal: () =>
                get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
        }),
        { name: 'belle-cart' }
    )
);
