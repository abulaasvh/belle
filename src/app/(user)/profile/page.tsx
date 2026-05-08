'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Package, Heart, LogOut, Settings, MapPin, CreditCard } from 'lucide-react';
import Button from '@/components/ui/Button';

// Mock Data
const orders = [
    { id: 'ORD-1234', date: 'Oct 12, 2026', total: 145.00, status: 'Delivered', items: 3 },
    { id: 'ORD-0987', date: 'Sep 05, 2026', total: 85.00, status: 'Delivered', items: 1 },
];

export default function ProfilePage() {
    const [activeTab, setActiveTab] = useState('orders');

    return (
        <div className="bg-gray-50 min-h-screen pt-8 pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Profile Header */}
                <div className="bg-white rounded-2xl p-8 mb-8 border border-gray-100 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-6">
                        <div className="w-20 h-20 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center text-3xl font-serif">
                            JD
                        </div>
                        <div>
                            <h1 className="text-2xl font-serif font-bold text-gray-900">Jane Doe</h1>
                            <p className="text-gray-500">jane.doe@example.com</p>
                        </div>
                    </div>
                    <Button variant="outline" className="hidden sm:flex">
                        Edit Profile
                    </Button>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar */}
                    <aside className="w-full lg:w-64 shrink-0">
                        <nav className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                            <ul className="flex flex-col">
                                <li>
                                    <button
                                        onClick={() => setActiveTab('orders')}
                                        className={`w-full flex items-center px-6 py-4 text-sm font-medium transition-colors ${activeTab === 'orders' ? 'bg-rose-50 text-rose-500 border-l-4 border-rose-500' : 'text-gray-600 hover:bg-gray-50'}`}
                                    >
                                        <Package className="w-5 h-5 mr-3" /> Orders
                                    </button>
                                </li>
                                <li>
                                    <Link
                                        href="/wishlist"
                                        className={`w-full flex items-center px-6 py-4 text-sm font-medium transition-colors ${activeTab === 'wishlist' ? 'bg-rose-50 text-rose-500 border-l-4 border-rose-500' : 'text-gray-600 hover:bg-gray-50'}`}
                                    >
                                        <Heart className="w-5 h-5 mr-3" /> Wishlist
                                    </Link>
                                </li>
                                <li>
                                    <button
                                        onClick={() => setActiveTab('settings')}
                                        className={`w-full flex items-center px-6 py-4 text-sm font-medium transition-colors ${activeTab === 'settings' ? 'bg-rose-50 text-rose-500 border-l-4 border-rose-500' : 'text-gray-600 hover:bg-gray-50'}`}
                                    >
                                        <Settings className="w-5 h-5 mr-3" /> Account Settings
                                    </button>
                                </li>
                                <li className="border-t border-gray-100 mt-2">
                                    <button className="w-full flex items-center px-6 py-4 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors">
                                        <LogOut className="w-5 h-5 mr-3" /> Sign Out
                                    </button>
                                </li>
                            </ul>
                        </nav>
                    </aside>

                    {/* Content Area */}
                    <div className="flex-1 bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm">
                        {activeTab === 'orders' && (
                            <div>
                                <h2 className="text-xl font-serif font-bold text-gray-900 mb-6">Order History</h2>
                                {orders.length > 0 ? (
                                    <div className="space-y-4">
                                        {orders.map((order) => (
                                            <div key={order.id} className="border border-gray-200 rounded-xl p-5 hover:border-gray-300 transition-colors">
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                                                    <div>
                                                        <p className="font-semibold text-gray-900">{order.id}</p>
                                                        <p className="text-sm text-gray-500 mt-1">{order.date} • {order.items} items</p>
                                                    </div>
                                                    <div className="flex items-center gap-4">
                                                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold uppercase tracking-wider">
                                                            {order.status}
                                                        </span>
                                                        <span className="font-medium text-gray-900">${order.total.toFixed(2)}</span>
                                                    </div>
                                                </div>
                                                <Button variant="outline" size="sm" className="w-full sm:w-auto mt-2">
                                                    View Details
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-12">
                                        <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                                        <h3 className="text-lg font-medium text-gray-900 mb-2">No orders yet</h3>
                                        <p className="text-gray-500 mb-6">When you buy products, they will appear here.</p>
                                        <Link href="/products" className="btn-primary">Start Shopping</Link>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'settings' && (
                            <div>
                                <h2 className="text-xl font-serif font-bold text-gray-900 mb-6">Account Settings</h2>
                                <div className="space-y-8 max-w-lg">
                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Personal Info</h3>
                                        <div className="border border-gray-200 rounded-xl p-5 bg-gray-50">
                                            <div className="flex justify-between mb-4">
                                                <div>
                                                    <p className="text-xs text-gray-500 uppercase tracking-wider">Name</p>
                                                    <p className="font-medium text-gray-900">Jane Doe</p>
                                                </div>
                                                <button className="text-sm text-rose-500 font-medium">Edit</button>
                                            </div>
                                            <div className="flex justify-between">
                                                <div>
                                                    <p className="text-xs text-gray-500 uppercase tracking-wider">Email</p>
                                                    <p className="font-medium text-gray-900">jane.doe@example.com</p>
                                                </div>
                                                <button className="text-sm text-rose-500 font-medium">Edit</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
