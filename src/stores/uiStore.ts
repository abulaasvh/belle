import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UIStore {
    isMobileMenuOpen: boolean;
    isSearchOpen: boolean;
    isDarkMode: boolean;
    toggleMobileMenu: () => void;
    closeMobileMenu: () => void;
    toggleSearch: () => void;
    closeSearch: () => void;
    toggleDarkMode: () => void;
}

export const useUIStore = create<UIStore>()(
    persist(
        (set) => ({
            isMobileMenuOpen: false,
            isSearchOpen: false,
            isDarkMode: false,
            toggleMobileMenu: () =>
                set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
            closeMobileMenu: () => set({ isMobileMenuOpen: false }),
            toggleSearch: () =>
                set((state) => ({ isSearchOpen: !state.isSearchOpen })),
            closeSearch: () => set({ isSearchOpen: false }),
            toggleDarkMode: () =>
                set((state) => ({ isDarkMode: !state.isDarkMode })),
        }),
        { name: 'belle-ui', partialize: (state) => ({ isDarkMode: state.isDarkMode }) }
    )
);
