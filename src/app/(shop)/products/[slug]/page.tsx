'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useCartStore } from '@/stores/cartStore';
import { useWishlistStore } from '@/stores/wishlistStore';
import Rating from '@/components/ui/Rating';
import Button from '@/components/ui/Button';
import { formatPrice } from '@/lib/utils';
import { Heart, Share2, ShieldCheck, Truck, RefreshCw, Minus, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');

    const { addItem } = useCartStore();
    const { toggleItem, isInWishlist } = useWishlistStore();

    // Mock product data
    const product = {
        id: '1',
        name: 'Luminesce Radiance Serum',
        slug: 'luminesce-radiance-serum',
        description: 'Our award-winning daily facial serum formulated with a potent blend of Vitamin C, Hyaluronic Acid, and botanical extracts. This lightweight formula absorbs instantly to visibly brighten dull skin, even tone, and reduce the appearance of fine lines over time.',
        price: 85,
        images: [
            'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=1200&q=80',
        ],
        categoryId: 'skincare',
        brand: 'Belle Skin',
        ingredients: 'Aqua/Water/Eau, Ascorbic Acid (Vitamin C), Glycerin, Sodium Hyaluronate, Rosa Damascena Flower Water, Aloe Barbadensis Leaf Juice, Citrus Aurantium Dulcis (Orange) Extract, Phenoxyethanol, Ethylhexylglycerin.',
        howToUse: 'Apply 3-4 drops to clean, dry face and neck every morning. Gently massage into skin using upward motions. Follow with your favorite moisturizer and SPF.',
        stock: 50,
        rating: 4.8,
        reviewCount: 124,
    };

    const isWished = isInWishlist(product.id);

    const handleAddToCart = () => {
        addItem({
            id: crypto.randomUUID(),
            productId: product.id,
            product: product as any,
            quantity,
        });
        toast.success('Added to cart');
    };

    return (
        <div className="bg-white">
            {/* Breadcrumb - desktop only */}
            <div className="hidden md:block border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <nav className="flex text-sm text-gray-500 font-medium">
                        <a href="/" className="hover:text-rose-500 transition-colors">Home</a>
                        <span className="mx-2">/</span>
                        <a href={`/products?category=${product.categoryId}`} className="hover:text-rose-500 transition-colors capitalize">{product.categoryId}</a>
                        <span className="mx-2">/</span>
                        <span className="text-gray-900">{product.name}</span>
                    </nav>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
                    {/* Gallery view */}
                    <div className="space-y-4">
                        <div className="aspect-[4/5] relative bg-gray-50 rounded-2xl overflow-hidden group">
                            <Image
                                src={product.images[0]}
                                alt={product.name}
                                fill
                                className="object-cover transition-transform duration-700 hover:scale-105"
                                priority
                            />
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col">
                        {product.brand && (
                            <p className="text-sm font-semibold text-rose-500 uppercase tracking-widest mb-2">
                                {product.brand}
                            </p>
                        )}

                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4 tracking-tight leading-tight">
                            {product.name}
                        </h1>

                        <div className="flex items-center gap-4 mb-6">
                            <div className="flex items-center gap-1.5">
                                <Rating value={product.rating} interactive={false} />
                                <span className="text-sm font-medium text-gray-900 ml-1">{product.rating}</span>
                                <a href="#reviews" className="text-sm text-gray-500 hover:text-rose-500 transition-colors underline underline-offset-2">
                                    ({product.reviewCount} reviews)
                                </a>
                            </div>
                        </div>

                        <p className="text-2xl lg:text-3xl font-medium text-gray-900 mb-8">
                            {formatPrice(product.price)}
                        </p>

                        {/* Actions */}
                        <div className="space-y-4 mb-10 pt-8 border-t border-gray-100">
                            <div className="flex items-center gap-4">
                                {/* Quantity */}
                                <div className="flex items-center border border-gray-200 rounded-lg p-1 bg-white h-14">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-rose-500 transition-colors"
                                    >
                                        <Minus className="w-4 h-4" />
                                    </button>
                                    <span className="w-8 text-center font-medium text-gray-900">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                        className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-rose-500 transition-colors"
                                    >
                                        <Plus className="w-4 h-4" />
                                    </button>
                                </div>

                                {/* Add to Cart */}
                                <Button
                                    onClick={handleAddToCart}
                                    className="flex-1 h-14 text-base"
                                >
                                    Add to Bag — {formatPrice(product.price * quantity)}
                                </Button>
                            </div>

                            <div className="flex items-center justify-between gap-4">
                                <button
                                    onClick={() => {
                                        toggleItem(product.id);
                                        toast.success(isWished ? 'Removed from wishlist' : 'Added to wishlist');
                                    }}
                                    className="flex items-center justify-center gap-2 py-3 px-4 w-full border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all"
                                >
                                    <Heart className={`w-4 h-4 ${isWished ? 'fill-rose-500 text-rose-500' : ''}`} />
                                    {isWished ? 'Saved to Wishlist' : 'Add to Wishlist'}
                                </button>
                            </div>
                        </div>

                        {/* Perks */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 py-6 border-y border-gray-100 px-2 lg:px-0 bg-nude-50/50 rounded-xl">
                            <div className="flex items-start gap-3">
                                <Truck className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-sm font-medium text-gray-900">Free, fast shipping</h4>
                                    <p className="text-xs text-gray-500 mt-0.5">On orders over $75.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <RefreshCw className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-sm font-medium text-gray-900">Easy Returns</h4>
                                    <p className="text-xs text-gray-500 mt-0.5">30-day return policy.</p>
                                </div>
                            </div>
                        </div>

                        {/* Tabs */}
                        <div className="flex border-b border-gray-200 mb-6 relative">
                            {['description', 'howToUse', 'ingredients'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`pb-4 text-sm font-medium transition-colors relative flex-1 text-center ${activeTab === tab ? 'text-rose-500' : 'text-gray-500 hover:text-gray-900'
                                        }`}
                                >
                                    {tab === 'howToUse' ? 'How to Use' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                                    {activeTab === tab && (
                                        <span className="absolute bottom-[-1px] left-0 w-full h-0.5 bg-rose-500" />
                                    )}
                                </button>
                            ))}
                        </div>

                        <div className="prose prose-sm prose-rose max-w-none text-gray-600 leading-relaxed min-h-[120px]">
                            {activeTab === 'description' && <p>{product.description}</p>}
                            {activeTab === 'howToUse' && <p>{product.howToUse}</p>}
                            {activeTab === 'ingredients' && <p>{product.ingredients}</p>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
