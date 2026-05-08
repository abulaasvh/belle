'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/stores/cartStore';
import { formatPrice } from '@/lib/utils';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { ShieldCheck, Truck, CreditCard, ChevronLeft } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CheckoutPage() {
    const { items, subtotal } = useCartStore();
    const [step, setStep] = useState<'shipping' | 'payment'>('shipping');
    const [isLoading, setIsLoading] = useState(false);

    const shippingCost = subtotal() > 75 ? 0 : 5.99;
    const tax = subtotal() * 0.08;
    const total = subtotal() + shippingCost + tax;

    const handleShippingSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep('payment');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handlePaymentSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            // Simulate payment processing
            await new Promise(resolve => setTimeout(resolve, 2000));
            toast.success('Order placed successfully!');
            // In real app, redirect to success page
            window.location.href = '/';
        } catch (error) {
            toast.error('Payment failed');
        } finally {
            setIsLoading(false);
        }
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-medium mb-4">Your cart is empty</h1>
                    <Link href="/products" className="btn-primary">Return to Shop</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
                <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">

                    {/* Main Checkout Flow */}
                    <div className="flex-1 order-2 lg:order-1">
                        {/* Logo for mobile checkout */}
                        <div className="lg:hidden mb-8 text-center">
                            <Link href="/" className="inline-flex items-center">
                                <span className="text-3xl font-serif font-bold text-gray-900">Belle</span>
                                <span className="text-3xl font-serif font-light text-rose-500">.</span>
                            </Link>
                        </div>

                        {/* Breadcrumbs */}
                        <nav className="flex items-center text-sm font-medium text-gray-500 mb-8 sm:mb-12">
                            <Link href="/cart" className="hover:text-gray-900 transition-colors flex items-center">
                                <ChevronLeft className="w-4 h-4 mr-1" />
                                Cart
                            </Link>
                            <span className="mx-3 text-gray-300">/</span>
                            <button
                                onClick={() => setStep('shipping')}
                                className={`transition-colors ${step === 'shipping' ? 'text-gray-900' : 'hover:text-gray-900'}`}
                            >
                                Shipping
                            </button>
                            <span className="mx-3 text-gray-300">/</span>
                            <span className={step === 'payment' ? 'text-gray-900' : ''}>
                                Payment
                            </span>
                        </nav>

                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 md:p-10">

                            {step === 'shipping' ? (
                                <div className="animate-fade-in">
                                    <div className="flex items-center gap-3 mb-8">
                                        <div className="w-10 h-10 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center">
                                            <Truck className="w-5 h-5" />
                                        </div>
                                        <h2 className="text-2xl font-serif font-bold text-gray-900">Shipping Information</h2>
                                    </div>

                                    <form onSubmit={handleShippingSubmit} className="space-y-6">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <Input label="First Name" required placeholder="Jane" />
                                            <Input label="Last Name" required placeholder="Doe" />
                                        </div>

                                        <Input label="Email Address" type="email" required placeholder="jane@example.com" />
                                        <Input label="Phone Number" type="tel" placeholder="(555) 123-4567" />

                                        <div className="space-y-5 pt-4 border-t border-gray-100">
                                            <Input label="Street Address" required placeholder="123 Beauty Lane" />
                                            <Input label="Apt, suite, etc. (optional)" placeholder="Apt 4B" />

                                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                                                <div className="sm:col-span-1">
                                                    <Input label="City" required placeholder="New York" />
                                                </div>
                                                <div className="sm:col-span-1">
                                                    <Input label="State" required placeholder="NY" />
                                                </div>
                                                <div className="sm:col-span-1">
                                                    <Input label="ZIP Code" required placeholder="10001" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="pt-6">
                                            <Button type="submit" className="w-full lg:w-auto text-base lg:px-10 h-14">
                                                Continue to Payment
                                            </Button>
                                        </div>
                                    </form>
                                </div>
                            ) : (
                                <div className="animate-fade-in">
                                    <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-100">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center">
                                                <CreditCard className="w-5 h-5" />
                                            </div>
                                            <h2 className="text-2xl font-serif font-bold text-gray-900">Payment</h2>
                                        </div>
                                        <button
                                            onClick={() => setStep('shipping')}
                                            className="text-sm font-medium text-rose-500 hover:text-rose-600 transition-colors underline-offset-2 hover:underline"
                                        >
                                            Edit Shipping
                                        </button>
                                    </div>

                                    {/* Mock Payment Form */}
                                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-8 relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-4">
                                            <ShieldCheck className="w-6 h-6 text-emerald-500" />
                                        </div>
                                        <h3 className="text-sm font-medium text-gray-900 mb-6">Credit Card</h3>
                                        <form onSubmit={handlePaymentSubmit} className="space-y-5">
                                            <Input
                                                label="Card Number"
                                                placeholder="0000 0000 0000 0000"
                                                maxLength={19}
                                                required
                                            />
                                            <div className="grid grid-cols-2 gap-5">
                                                <Input label="Expiration Date" placeholder="MM/YY" maxLength={5} required />
                                                <Input label="CVC" placeholder="123" maxLength={4} type="password" required />
                                            </div>
                                            <Input label="Name on Card" placeholder="Jane Doe" required />

                                            <div className="pt-6">
                                                <Button
                                                    type="submit"
                                                    className="w-full h-14 text-base shadow-lg shadow-rose-200"
                                                    isLoading={isLoading}
                                                >
                                                    Pay {formatPrice(total)}
                                                </Button>
                                            </div>
                                            <p className="text-xs text-center text-gray-500 mt-4 flex items-center justify-center">
                                                <Lock className="w-3 h-3 mr-1" />
                                                Payments are secure and encrypted.
                                            </p>
                                        </form>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Order Summary Sidebar */}
                    <div className="w-full lg:w-[420px] order-1 lg:order-2">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 sticky top-6">
                            <h2 className="text-lg font-serif font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">Order Summary</h2>

                            {/* Mini Cart Items */}
                            <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2 scrollbar-hide">
                                {items.map((item) => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-lg relative overflow-hidden shrink-0">
                                            <img src={item.product.images[0]} alt={item.product.name} className="object-cover w-full h-full" />
                                            <div className="absolute -top-2 -right-2 bg-gray-500 text-white w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-bold z-10 scale-90">
                                                {item.quantity}
                                            </div>
                                        </div>
                                        <div className="flex-1 flex justify-between pt-1">
                                            <div>
                                                <h4 className="text-sm font-medium text-gray-900 line-clamp-1">{item.product.name}</h4>
                                                {item.product.brand && <p className="text-xs text-gray-500">{item.product.brand}</p>}
                                            </div>
                                            <span className="text-sm font-medium text-gray-900 ml-4 shrink-0">
                                                {formatPrice(item.product.price * item.quantity)}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Totals */}
                            <div className="space-y-3 pb-6 border-b border-gray-100">
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Subtotal</span>
                                    <span className="font-medium text-gray-900">{formatPrice(subtotal())}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Shipping</span>
                                    <span className="font-medium text-gray-900">
                                        {shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Estimated Tax</span>
                                    <span className="font-medium text-gray-900">{formatPrice(tax)}</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-center mt-6">
                                <span className="text-lg font-serif font-bold text-gray-900">Total</span>
                                <span className="text-xl font-bold text-gray-900">{formatPrice(total)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Temporary Lock icon since it's not imported at the top
function Lock(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
    );
}
