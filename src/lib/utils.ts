import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
    return clsx(inputs);
}

export function formatPrice(price: number, currency = 'USD'): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
    }).format(price);
}

export function formatDate(date: Date | string): string {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    }).format(new Date(date));
}

export function slugify(text: string): string {
    return text
        .toLowerCase()
        .replace(/[^\w ]+/g, '')
        .replace(/ +/g, '-');
}

export function truncate(str: string, length: number): string {
    if (str.length <= length) return str;
    return str.slice(0, length) + '...';
}

export function getInitials(name: string): string {
    return name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
}

export function generateSKU(category: string, id: string): string {
    const prefix = category.slice(0, 3).toUpperCase();
    const suffix = id.slice(-6).toUpperCase();
    return `${prefix}-${suffix}`;
}

export function calculateDiscount(price: number, comparePrice: number): number {
    if (!comparePrice || comparePrice <= price) return 0;
    return Math.round(((comparePrice - price) / comparePrice) * 100);
}

export function debounce<T extends (...args: unknown[]) => unknown>(
    func: T,
    wait: number
): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout;
    return (...args: Parameters<T>) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
}

export function getStarArray(rating: number): ('full' | 'half' | 'empty')[] {
    const stars: ('full' | 'half' | 'empty')[] = [];
    for (let i = 1; i <= 5; i++) {
        if (rating >= i) stars.push('full');
        else if (rating >= i - 0.5) stars.push('half');
        else stars.push('empty');
    }
    return stars;
}

export const PRODUCT_CATEGORIES = [
    'Skincare',
    'Makeup',
    'Fragrance',
    'Haircare',
    'Body Care',
    'Tools & Accessories',
] as const;

export const ORDER_STATUSES = {
    PENDING: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
    PROCESSING: { label: 'Processing', color: 'bg-blue-100 text-blue-800' },
    SHIPPED: { label: 'Shipped', color: 'bg-purple-100 text-purple-800' },
    DELIVERED: { label: 'Delivered', color: 'bg-green-100 text-green-800' },
    CANCELLED: { label: 'Cancelled', color: 'bg-red-100 text-red-800' },
    REFUNDED: { label: 'Refunded', color: 'bg-gray-100 text-gray-800' },
} as const;
