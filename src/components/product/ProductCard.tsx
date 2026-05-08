'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import Rating from '@/components/ui/Rating';
import { ProductType } from '@/types';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import { useWishlistStore } from '@/stores/wishlistStore';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

interface ProductCardProps {
    product: ProductType;
    variant?: 'default' | 'compact';
}

export default function ProductCard({ product, variant = 'default' }: ProductCardProps) {
    const { toggleItem, isInWishlist } = useWishlistStore();
    const discount = product.comparePrice
        ? calculateDiscount(product.price, product.comparePrice)
        : 0;
    const isWished = isInWishlist(product.id);

    const handleWishlist = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        toggleItem(product.id);
        toast.success(isWished ? 'Removed from wishlist' : 'Added to wishlist');
    };

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        toast.success('Added to cart');
    };

    return (
        <Link href={`/products/${product.slug}`} className="group block">
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-gray-200 hover:-translate-y-1">
                {/* Image */}
                <div className="relative aspect-[3/4] bg-gray-50 overflow-hidden">
                    <Image
                        src={product.images[0] || '/images/placeholder.jpg'}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                        {discount > 0 && (
                            <span className="badge-sale text-[10px] sm:text-xs">{discount}% OFF</span>
                        )}
                        {product.isNew && (
                            <span className="badge-new text-[10px] sm:text-xs">NEW</span>
                        )}
                        {product.stock === 0 && (
                            <span className="badge-soldout text-[10px] sm:text-xs">SOLD OUT</span>
                        )}
                    </div>

                    {/* Quick Actions */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                        <button
                            onClick={handleWishlist}
                            className={cn(
                                'p-2 rounded-full shadow-md transition-all duration-200',
                                isWished
                                    ? 'bg-rose-500 text-white'
                                    : 'bg-white text-gray-600 hover:bg-rose-50 hover:text-rose-500'
                            )}
                            aria-label="Add to wishlist"
                        >
                            <Heart className={cn('w-4 h-4', isWished && 'fill-current')} />
                        </button>
                        <button
                            className="p-2 bg-white rounded-full shadow-md text-gray-600 hover:bg-rose-50 hover:text-rose-500 transition-all duration-200"
                            aria-label="Quick view"
                        >
                            <Eye className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Add to Cart Button */}
                    {product.stock > 0 && (
                        <div className="absolute bottom-0 inset-x-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                            <button
                                onClick={handleAddToCart}
                                className="w-full flex items-center justify-center gap-2 py-2.5 bg-white/90 backdrop-blur-sm text-gray-900 text-sm font-medium rounded-xl hover:bg-white transition-colors shadow-lg"
                            >
                                <ShoppingBag className="w-4 h-4" />
                                Add to Cart
                            </button>
                        </div>
                    )}
                </div>

                {/* Info */}
                <div className={cn('p-4', variant === 'compact' && 'p-3')}>
                    {product.brand && (
                        <p className="text-[11px] sm:text-xs text-gray-400 uppercase tracking-wider mb-1">
                            {product.brand}
                        </p>
                    )}
                    <h3 className="text-sm font-medium text-gray-900 line-clamp-2 group-hover:text-rose-500 transition-colors">
                        {product.name}
                    </h3>
                    <div className="flex items-center gap-1.5 mt-1.5">
                        <Rating value={product.rating} size="sm" />
                        {product.reviewCount > 0 && (
                            <span className="text-xs text-gray-400">({product.reviewCount})</span>
                        )}
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                        <span className="text-base font-semibold text-gray-900">
                            {formatPrice(product.price)}
                        </span>
                        {product.comparePrice && (
                            <span className="text-sm text-gray-400 line-through">
                                {formatPrice(product.comparePrice)}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
}
