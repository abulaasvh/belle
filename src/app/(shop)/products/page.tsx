'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import ProductCard from '@/components/product/ProductCard';
import { ProductGridSkeleton } from '@/components/ui/Skeleton';
import { Filter, ChevronDown, Check } from 'lucide-react';
import type { ProductType } from '@/types';
import { cn } from '@/lib/utils';

// Mock data (replace with API call)
const allProducts: ProductType[] = [
    {
        id: '1',
        name: 'Luminesce Radiance Serum',
        slug: 'luminesce-radiance-serum',
        description: 'A powerful brightening serum.',
        price: 85,
        images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80'],
        categoryId: 'c1',
        brand: 'Belle Skin',
        stock: 50,
        featured: true,
        isNew: true,
        rating: 4.8,
        reviewCount: 124,
        tags: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: '2',
        name: 'Velvet Matte Lipstick',
        slug: 'velvet-matte-lipstick',
        description: 'Long-lasting matte finish.',
        price: 32,
        images: ['https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80'],
        categoryId: 'makeup',
        brand: 'Belle Color',
        stock: 100,
        featured: true,
        isNew: false,
        rating: 4.5,
        reviewCount: 89,
        tags: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: '3',
        name: 'Hydrating Rose Mist',
        slug: 'hydrating-rose-mist',
        description: 'Refreshing facial mist.',
        price: 45,
        comparePrice: 55,
        images: ['https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80'],
        categoryId: 'skincare',
        brand: 'Belle Skin',
        stock: 20,
        featured: true,
        isNew: false,
        rating: 4.9,
        reviewCount: 215,
        tags: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: '4',
        name: 'Golden Hour Bronzer',
        slug: 'golden-hour-bronzer',
        description: 'Sun-kissed glow.',
        price: 48,
        images: ['https://images.unsplash.com/photo-1596462502278-27bf85033e5a?auto=format&fit=crop&w=800&q=80'],
        categoryId: 'makeup',
        brand: 'Belle Color',
        stock: 0,
        featured: true,
        isNew: false,
        rating: 4.7,
        reviewCount: 156,
        tags: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: '5',
        name: 'Midnight Recovery Cream',
        slug: 'midnight-recovery-cream',
        description: 'Night repair cream.',
        price: 110,
        images: ['https://images.unsplash.com/photo-1615397323626-6ec19b4b0e50?auto=format&fit=crop&w=800&q=80'],
        categoryId: 'skincare',
        brand: 'Belle Skin',
        stock: 30,
        featured: false,
        isNew: true,
        rating: 4.6,
        reviewCount: 45,
        tags: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: '6',
        name: 'Silk Finish Foundation',
        slug: 'silk-finish-foundation',
        description: 'Medium coverage foundation.',
        price: 55,
        images: ['https://images.unsplash.com/photo-1599839619722-39751411ea63?auto=format&fit=crop&w=800&q=80'],
        categoryId: 'makeup',
        brand: 'Belle Color',
        stock: 75,
        featured: false,
        isNew: false,
        rating: 4.3,
        reviewCount: 312,
        tags: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];

const sortOptions = [
    { id: 'featured', name: 'Featured' },
    { id: 'newest', name: 'Newest Arrivals' },
    { id: 'price-asc', name: 'Price: Low to High' },
    { id: 'price-desc', name: 'Price: High to Low' },
    { id: 'rating', name: 'Highest Rated' },
];

const categoryOptions = [
    { id: 'skincare', name: 'Skincare' },
    { id: 'makeup', name: 'Makeup' },
    { id: 'fragrance', name: 'Fragrance' },
    { id: 'body-care', name: 'Body Care' },
];

export default function ProductsPage() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [products, setProducts] = useState<ProductType[]>([]);
    const [loading, setLoading] = useState(true);
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const currentCategory = searchParams.get('category') || '';
    const currentSort = searchParams.get('sort') || 'featured';

    useEffect(() => {
        // Simulate API fetch delay
        setLoading(true);
        const timer = setTimeout(() => {
            let filtered = [...allProducts];

            // Filter
            if (currentCategory) {
                filtered = filtered.filter(p => p.categoryId === currentCategory);
            }

            // Sort
            if (currentSort === 'price-asc') {
                filtered.sort((a, b) => a.price - b.price);
            } else if (currentSort === 'price-desc') {
                filtered.sort((a, b) => b.price - a.price);
            } else if (currentSort === 'rating') {
                filtered.sort((a, b) => b.rating - a.rating);
            } else if (currentSort === 'newest') {
                filtered.sort((a, b) => (a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1));
            }

            setProducts(filtered);
            setLoading(false);
        }, 600);

        return () => clearTimeout(timer);
    }, [currentCategory, currentSort]);

    const updateFilters = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        router.push(`/products?${params.toString()}`);
    };

    return (
        <div className="bg-white min-h-screen pt-8 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Page Header */}
                <div className="border-b border-gray-100 pb-8 mb-8">
                    <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">
                        {currentCategory
                            ? categoryOptions.find(c => c.id === currentCategory)?.name || 'All Products'
                            : 'All Products'}
                    </h1>
                    <p className="text-gray-500 max-w-2xl">
                        Explore our curated collection of clean, high-performance beauty and skincare essentials designed to elevate your daily ritual.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                    {/* Mobile Filter Toggle */}
                    <div className="lg:hidden flex items-center justify-between border border-gray-200 rounded-lg p-4">
                        <button
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                            className="flex items-center text-gray-700 font-medium"
                        >
                            <Filter className="w-5 h-5 mr-2" />
                            Filters {currentCategory && <span className="ml-2 w-2 h-2 rounded-full bg-rose-500"></span>}
                        </button>
                        <div className="relative group">
                            <select
                                value={currentSort}
                                onChange={(e) => updateFilters('sort', e.target.value)}
                                className="appearance-none bg-transparent pr-8 py-2 font-medium text-gray-700 focus:outline-none focus:ring-0 cursor-pointer"
                            >
                                {sortOptions.map((opt) => (
                                    <option key={opt.id} value={opt.id}>{opt.name}</option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    {/* Sidebar / Filters */}
                    <aside className={cn(
                        "w-full lg:w-64 shrink-0 transition-all duration-300",
                        !isFilterOpen && "hidden lg:block"
                    )}>
                        <div className="sticky top-28 space-y-10">
                            {/* Category Filter */}
                            <div>
                                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Categories</h3>
                                <ul className="space-y-3">
                                    <li>
                                        <button
                                            onClick={() => updateFilters('category', '')}
                                            className={cn(
                                                "flex items-center text-sm transition-colors w-full text-left",
                                                !currentCategory ? "text-rose-500 font-medium" : "text-gray-600 hover:text-gray-900"
                                            )}
                                        >
                                            <span className="flex-1">All Collections</span>
                                            {!currentCategory && <Check className="w-4 h-4" />}
                                        </button>
                                    </li>
                                    {categoryOptions.map((cat) => (
                                        <li key={cat.id}>
                                            <button
                                                onClick={() => updateFilters('category', cat.id)}
                                                className={cn(
                                                    "flex items-center text-sm transition-colors w-full text-left",
                                                    currentCategory === cat.id ? "text-rose-500 font-medium" : "text-gray-600 hover:text-gray-900"
                                                )}
                                            >
                                                <span className="flex-1">{cat.name}</span>
                                                {currentCategory === cat.id && <Check className="w-4 h-4" />}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Price Filter (UI only for now) */}
                            <div>
                                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Price</h3>
                                <div className="space-y-3">
                                    {['Under $50', '$50 - $100', 'Over $100'].map((range) => (
                                        <label key={range} className="flex items-center cursor-pointer group">
                                            <div className="w-4 h-4 border border-gray-300 rounded flex items-center justify-center mr-3 group-hover:border-rose-400 transition-colors">
                                            </div>
                                            <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">{range}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Product Grid */}
                    <div className="flex-1">
                        {/* Desktop Sort Header */}
                        <div className="hidden lg:flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
                            <p className="text-sm text-gray-500">
                                Showing {products.length} products
                            </p>
                            <div className="flex items-center">
                                <span className="text-sm text-gray-500 mr-3">Sort by:</span>
                                <div className="relative">
                                    <select
                                        value={currentSort}
                                        onChange={(e) => updateFilters('sort', e.target.value)}
                                        className="appearance-none bg-white border border-gray-200 rounded-lg pl-4 pr-10 py-2 text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 cursor-pointer transition-all"
                                    >
                                        {sortOptions.map((opt) => (
                                            <option key={opt.id} value={opt.id}>{opt.name}</option>
                                        ))}
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                </div>
                            </div>
                        </div>

                        {loading ? (
                            <ProductGridSkeleton count={8} />
                        ) : products.length > 0 ? (
                            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
                                {products.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="py-20 text-center">
                                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Filter className="w-10 h-10 text-gray-300" />
                                </div>
                                <h3 className="text-xl font-medium text-gray-900 mb-2">No products found</h3>
                                <p className="text-gray-500 max-w-sm mx-auto mb-8">
                                    We couldn't find anything matching your current filters. Try removing some to see more results.
                                </p>
                                <button
                                    onClick={() => {
                                        router.push('/products');
                                    }}
                                    className="btn-outline"
                                >
                                    Clear all filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
