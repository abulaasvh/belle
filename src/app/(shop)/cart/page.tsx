'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/stores/cartStore';
import { formatPrice } from '@/lib/utils';
import Button from '@/components/ui/Button';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CartPage() {
    const { items, updateQuantity, removeItem, clearCart, subtotal } = useCartStore();

    if (items.length === 0) {
        return (
            <div className="min-h-[70vh] bg-gray-50 flex items-center justify-center py-20 px-4">
                <div className="bg-white p-10 md:p-14 rounded-2xl shadow-sm border border-gray-100 max-w-lg w-full text-center">
                    <div className="w-24 h-24 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-8 animate-fade-in">
                        <ShoppingBag className="w-10 h-10" />
                    </div>
                    <h1 className="text-3xl font-serif font-bold text-gray-900 mb-4 tracking-tight">Your cart is empty</h1>
                    <p className="text-gray-500 mb-10 leading-relaxed max-w-xs mx-auto">
                        Discover our collection of premium clean beauty products and find your next favorite.
                    </p>
                    <Link href="/products" className="btn-primary w-full text-base py-4">
                        Start Shopping
                        <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                </div>
            </div>
        );
    }

    const shipping = subtotal() > 75 ? 0 : 5.99;
    const tax = subtotal() * 0.08; // 8% tax
    const total = subtotal() + shipping + tax;

    return (
        <div className="bg-white min-h-screen pt-8 pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-8 md:mb-12">Your Shopping Bag</h1>

                <div className="flex flex-col lg:flex-row gap-12 xl:gap-16">
                    {/* Cart Items List */}
                    <div className="flex-1">
                        <div className="hidden sm:grid sm:grid-cols-12 gap-4 pb-4 border-b border-gray-200 text-sm font-medium text-gray-400 uppercase tracking-wider">
                            <div className="sm:col-span-6">Product</div>
                            <div className="sm:col-span-3 text-center">Quantity</div>
                            <div className="sm:col-span-3 text-right">Total</div>
                        </div>

                        <ul className="divide-y divide-gray-100">
                            {items.map((item) => (
                                <li key={item.id} className="py-6 flex flex-col sm:flex-row gap-6">
                                    {/* Product Details */}
                                    <div className="flex flex-1 gap-6 sm:w-1/2">
                                        <Link href={`/products/${item.product.slug}`} className="shrink-0">
                                            <div className="w-24 h-32 md:w-32 md:h-40 bg-gray-50 rounded-xl overflow-hidden relative border border-gray-100 group">
                                                <Image
                                                    src={item.product.images[0]}
                                                    alt={item.product.name}
                                                    fill
                                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                                />
                                            </div>
                                        </Link>
                                        <div className="flex flex-col justify-center">
                                            <Link href={`/products/${item.product.slug}`} className="font-medium text-gray-900 text-base mb-1 hover:text-rose-500 transition-colors">
                                                {item.product.name}
                                            </Link>
                                            <p className="text-gray-500 text-sm mb-3">{formatPrice(item.product.price)}</p>

                                            {/* Mobile Actions */}
                                            <div className="sm:hidden flex items-center justify-between mt-auto w-full max-w-[200px]">
                                                <div className="flex items-center border border-gray-200 rounded-lg h-9">
                                                    <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="w-9 h-full flex justify-center items-center text-gray-500 hover:text-rose-500">
                                                        <Minus className="w-3 h-3" />
                                                    </button>
                                                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.id, Math.min(item.product.stock, item.quantity + 1))} className="w-9 h-full flex justify-center items-center text-gray-500 hover:text-rose-500">
                                                        <Plus className="w-3 h-3" />
                                                    </button>
                                                </div>
                                                <button
                                                    onClick={() => { removeItem(item.id); toast.success('Item removed'); }}
                                                    className="text-gray-400 hover:text-rose-500 p-2"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Desktop Actions */}
                                    <div className="hidden sm:flex flex-row flex-1 items-center justify-between">
                                        <div className="flex items-center justify-center w-full">
                                            <div className="flex items-center border border-gray-200 rounded-lg h-10 bg-white">
                                                <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="w-10 h-full flex justify-center items-center text-gray-500 hover:text-rose-500 transition-colors">
                                                    <Minus className="w-3.5 h-3.5" />
                                                </button>
                                                <span className="w-10 text-center font-medium text-sm text-gray-900">{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, Math.min(item.product.stock, item.quantity + 1))} className="w-10 h-full flex justify-center items-center text-gray-500 hover:text-rose-500 transition-colors">
                                                    <Plus className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-end w-full gap-4">
                                            <span className="font-semibold text-gray-900">
                                                {formatPrice(item.product.price * item.quantity)}
                                            </span>
                                            <button
                                                onClick={() => { removeItem(item.id); toast.success('Item removed'); }}
                                                className="p-2 text-gray-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                                                aria-label="Remove item"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Order Summary */}
                    <div className="w-full lg:w-[400px]">
                        <div className="bg-gray-50 rounded-2xl p-6 lg:p-8 border border-gray-100 sticky top-28">
                            <h2 className="text-xl font-serif font-bold text-gray-900 mb-6">Order Summary</h2>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span className="font-medium text-gray-900">{formatPrice(subtotal())}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Estimated Shipping</span>
                                    <span className="font-medium text-gray-900">
                                        {shipping === 0 ? <span className="text-emerald-500">Free</span> : formatPrice(shipping)}
                                    </span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Estimated Tax</span>
                                    <span className="font-medium text-gray-900">{formatPrice(tax)}</span>
                                </div>
                            </div>

                            <div className="border-t border-gray-200 py-6 mb-6">
                                <div className="flex justify-between items-center text-lg md:text-xl text-gray-900">
                                    <span className="font-serif font-bold">Total</span>
                                    <span className="font-bold">{formatPrice(total)}</span>
                                </div>
                            </div>

                            <Link href="/checkout" className="block w-full">
                                <Button className="w-full py-4 text-base">
                                    Proceed to Checkout
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
