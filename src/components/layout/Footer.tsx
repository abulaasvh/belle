import Link from 'next/link';
import { Heart } from 'lucide-react';

const footerLinks = {
    shop: [
        { name: 'Skincare', href: '/products?category=skincare' },
        { name: 'Makeup', href: '/products?category=makeup' },
        { name: 'Fragrance', href: '/products?category=fragrance' },
        { name: 'Haircare', href: '/products?category=haircare' },
        { name: 'New Arrivals', href: '/products?sort=newest' },
        { name: 'Best Sellers', href: '/products?sort=popular' },
    ],
    company: [
        { name: 'About Us', href: '/about' },
        { name: 'Contact', href: '/contact' },
        { name: 'FAQ', href: '/faq' },
        { name: 'Careers', href: '#' },
        { name: 'Press', href: '#' },
    ],
    support: [
        { name: 'Shipping & Returns', href: '/faq' },
        { name: 'Order Tracking', href: '/orders' },
        { name: 'Privacy Policy', href: '#' },
        { name: 'Terms of Service', href: '#' },
        { name: 'Accessibility', href: '#' },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-gray-50 border-t border-gray-100">
            {/* Newsletter */}
            <div className="bg-nude-50 border-b border-nude-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                    <div className="max-w-xl mx-auto text-center">
                        <h3 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 mb-3">
                            Join the Belle Community
                        </h3>
                        <p className="text-gray-500 mb-6">
                            Subscribe for exclusive offers, beauty tips, and new product launches.
                        </p>
                        <form className="flex flex-col sm:flex-row gap-3">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-5 py-3.5 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 transition-all"
                                required
                            />
                            <button
                                type="submit"
                                className="px-8 py-3.5 bg-rose-500 text-white font-medium rounded-xl hover:bg-rose-600 transition-all duration-300 hover:shadow-lg hover:shadow-rose-200 active:scale-[0.98]"
                            >
                                Subscribe
                            </button>
                        </form>
                        <p className="text-xs text-gray-400 mt-3">
                            By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
                        </p>
                    </div>
                </div>
            </div>

            {/* Links */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="inline-block">
                            <span className="text-2xl font-serif font-bold text-gray-900">Belle</span>
                            <span className="text-2xl font-serif font-light text-rose-500">.</span>
                        </Link>
                        <p className="mt-4 text-sm text-gray-500 leading-relaxed">
                            Premium cosmetics for the modern woman. Clean beauty, luxurious textures, stunning results.
                        </p>
                        <div className="flex items-center space-x-4 mt-6">
                            <a
                                href="#"
                                className="p-2 text-gray-400 hover:text-rose-500 transition-colors"
                                aria-label="Instagram"
                            >
                                <span className="text-sm font-medium">Instagram</span>
                            </a>
                            <a
                                href="#"
                                className="p-2 text-gray-400 hover:text-rose-500 transition-colors"
                                aria-label="Facebook"
                            >
                                <span className="text-sm font-medium">Facebook</span>
                            </a>
                            <a
                                href="#"
                                className="p-2 text-gray-400 hover:text-rose-500 transition-colors"
                                aria-label="Twitter"
                            >
                                <span className="text-sm font-medium">Twitter</span>
                            </a>
                        </div>
                    </div>

                    {/* Shop */}
                    <div>
                        <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                            Shop
                        </h4>
                        <ul className="space-y-3">
                            {footerLinks.shop.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-500 hover:text-rose-500 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                            Company
                        </h4>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-500 hover:text-rose-500 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                            Support
                        </h4>
                        <ul className="space-y-3">
                            {footerLinks.support.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-500 hover:text-rose-500 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom */}
            <div className="border-t border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-gray-400">
                        © {new Date().getFullYear()} Belle Cosmetics. All rights reserved.
                    </p>
                    <div className="flex items-center space-x-6">
                        <span className="text-xs text-gray-400">We accept</span>
                        <div className="flex items-center space-x-2 text-xs text-gray-500 font-medium">
                            <span className="px-2 py-1 bg-gray-100 rounded">Visa</span>
                            <span className="px-2 py-1 bg-gray-100 rounded">Mastercard</span>
                            <span className="px-2 py-1 bg-gray-100 rounded">Amex</span>
                            <span className="px-2 py-1 bg-gray-100 rounded">PayPal</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer >
    );
}
