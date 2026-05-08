'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import {
    Search,
    ShoppingBag,
    Heart,
    User,
    Menu,
    X,
    ChevronDown,
} from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useUIStore } from '@/stores/uiStore';

const navigation = [
    { name: 'Shop', href: '/products' },
    {
        name: 'Categories',
        href: '/products',
        children: [
            { name: 'Skincare', href: '/products?category=skincare' },
            { name: 'Makeup', href: '/products?category=makeup' },
            { name: 'Fragrance', href: '/products?category=fragrance' },
            { name: 'Haircare', href: '/products?category=haircare' },
            { name: 'Body Care', href: '/products?category=body-care' },
        ],
    },
    { name: 'New Arrivals', href: '/products?sort=newest' },
    { name: 'Best Sellers', href: '/products?sort=popular' },
    { name: 'About', href: '/about' },
];

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const { isMobileMenuOpen, isSearchOpen, toggleMobileMenu, toggleSearch, closeSearch } =
        useUIStore();
    const totalItems = useCartStore((s) => s.totalItems);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {/* Announcement Bar */}
            <div className="bg-rose-500 text-white text-center py-2 text-xs sm:text-sm font-medium tracking-wide">
                ✨ Free shipping on orders over $75 | Use code <span className="font-bold">BELLE20</span> for 20% off
            </div>

            <header
                className={`sticky top-0 z-40 transition-all duration-300 ${scrolled
                        ? 'bg-white/95 backdrop-blur-md shadow-sm'
                        : 'bg-white'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 lg:h-20">
                        {/* Mobile menu button */}
                        <button
                            onClick={toggleMobileMenu}
                            className="lg:hidden p-2 text-gray-600 hover:text-gray-900 transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>

                        {/* Logo */}
                        <Link
                            href="/"
                            className="flex items-center"
                        >
                            <span className="text-2xl lg:text-3xl font-serif font-bold tracking-tight text-gray-900">
                                Belle
                            </span>
                            <span className="text-2xl lg:text-3xl font-serif font-light text-rose-500 ml-1">
                                .
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center space-x-8">
                            {navigation.map((item) => (
                                <div
                                    key={item.name}
                                    className="relative"
                                    onMouseEnter={() => item.children && setActiveDropdown(item.name)}
                                    onMouseLeave={() => setActiveDropdown(null)}
                                >
                                    <Link
                                        href={item.href}
                                        className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors py-2"
                                    >
                                        {item.name}
                                        {item.children && (
                                            <ChevronDown className="w-3.5 h-3.5 ml-1 transition-transform" />
                                        )}
                                    </Link>
                                    {item.children && activeDropdown === item.name && (
                                        <div className="absolute top-full left-0 w-48 py-2 bg-white rounded-xl shadow-lg border border-gray-100 animate-slide-down">
                                            {item.children.map((child) => (
                                                <Link
                                                    key={child.name}
                                                    href={child.href}
                                                    className="block px-4 py-2.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-rose-50 transition-colors"
                                                >
                                                    {child.name}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </nav>

                        {/* Right Actions */}
                        <div className="flex items-center space-x-1 sm:space-x-3">
                            <button
                                onClick={toggleSearch}
                                className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                                aria-label="Search"
                            >
                                <Search className="w-5 h-5" />
                            </button>

                            <Link
                                href="/wishlist"
                                className="p-2 text-gray-600 hover:text-gray-900 transition-colors hidden sm:block"
                                aria-label="Wishlist"
                            >
                                <Heart className="w-5 h-5" />
                            </Link>

                            <Link
                                href="/profile"
                                className="p-2 text-gray-600 hover:text-gray-900 transition-colors hidden sm:block"
                                aria-label="Account"
                            >
                                <User className="w-5 h-5" />
                            </Link>

                            <Link
                                href="/cart"
                                className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors"
                                aria-label="Cart"
                            >
                                <ShoppingBag className="w-5 h-5" />
                                {totalItems() > 0 && (
                                    <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                                        {totalItems()}
                                    </span>
                                )}
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Search Overlay */}
                {isSearchOpen && (
                    <div className="absolute inset-x-0 top-full bg-white border-t border-gray-100 shadow-lg animate-slide-down">
                        <div className="max-w-3xl mx-auto px-4 py-6">
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search for products..."
                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border-0 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-200 text-lg"
                                    autoFocus
                                />
                                <button
                                    onClick={() => { closeSearch(); setSearchQuery(''); }}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden absolute inset-x-0 top-full bg-white border-t border-gray-100 shadow-lg animate-slide-down">
                        <nav className="max-w-7xl mx-auto px-4 py-4 space-y-1">
                            {navigation.map((item) => (
                                <div key={item.name}>
                                    <Link
                                        href={item.href}
                                        className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                                        onClick={toggleMobileMenu}
                                    >
                                        {item.name}
                                    </Link>
                                    {item.children && (
                                        <div className="ml-4 space-y-1">
                                            {item.children.map((child) => (
                                                <Link
                                                    key={child.name}
                                                    href={child.href}
                                                    className="block px-4 py-2 text-sm text-gray-500 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                                                    onClick={toggleMobileMenu}
                                                >
                                                    {child.name}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                            <div className="border-t border-gray-100 pt-4 mt-4">
                                <Link
                                    href="/wishlist"
                                    className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                                    onClick={toggleMobileMenu}
                                >
                                    Wishlist
                                </Link>
                                <Link
                                    href="/profile"
                                    className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                                    onClick={toggleMobileMenu}
                                >
                                    My Account
                                </Link>
                            </div>
                        </nav>
                    </div>
                )}
            </header>
        </>
    );
}
