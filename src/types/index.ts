export interface ProductType {
    id: string;
    name: string;
    slug: string;
    description: string;
    shortDescription?: string;
    price: number;
    comparePrice?: number;
    images: string[];
    categoryId: string;
    category?: CategoryType;
    brand?: string;
    ingredients?: string;
    howToUse?: string;
    stock: number;
    sku?: string;
    featured: boolean;
    isNew: boolean;
    rating: number;
    reviewCount: number;
    tags: string[];
    variants?: ProductVariantType[];
    reviews?: ReviewType[];
    createdAt: string;
    updatedAt: string;
}

export interface CategoryType {
    id: string;
    name: string;
    slug: string;
    description?: string;
    image?: string;
    parentId?: string;
    children?: CategoryType[];
    _count?: { products: number };
}

export interface ProductVariantType {
    id: string;
    productId: string;
    name: string;
    value: string;
    stock: number;
    priceAdjustment: number;
    image?: string;
}

export interface ReviewType {
    id: string;
    userId: string;
    user: { name: string; image?: string };
    productId: string;
    rating: number;
    title?: string;
    comment: string;
    verified: boolean;
    helpful: number;
    createdAt: string;
}

export interface CartItemType {
    id: string;
    productId: string;
    product: ProductType;
    quantity: number;
    variant?: string;
}

export interface OrderType {
    id: string;
    userId: string;
    status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED';
    subtotal: number;
    shipping: number;
    tax: number;
    discount: number;
    total: number;
    couponCode?: string;
    shippingAddress: AddressType;
    trackingNumber?: string;
    items: OrderItemType[];
    createdAt: string;
    updatedAt: string;
}

export interface OrderItemType {
    id: string;
    productId: string;
    product?: ProductType;
    name: string;
    price: number;
    quantity: number;
    variant?: string;
    image?: string;
}

export interface AddressType {
    id?: string;
    label?: string;
    firstName: string;
    lastName: string;
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    phone?: string;
    isDefault?: boolean;
}

export interface CouponType {
    id: string;
    code: string;
    type: 'PERCENTAGE' | 'FIXED';
    value: number;
    minPurchase?: number;
    maxDiscount?: number;
    usageLimit?: number;
    usedCount: number;
    isActive: boolean;
    expiresAt?: string;
}

export interface UserType {
    id: string;
    name: string;
    email: string;
    image?: string;
    role: 'USER' | 'ADMIN';
    phone?: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        page: number;
        pageSize: number;
        totalCount: number;
        totalPages: number;
    };
}

export interface ProductFilters {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    rating?: number;
    brand?: string;
    search?: string;
    sort?: 'price-asc' | 'price-desc' | 'newest' | 'rating' | 'popular';
    page?: number;
    pageSize?: number;
}

export interface AdminStats {
    totalRevenue: number;
    totalOrders: number;
    totalCustomers: number;
    totalProducts: number;
    recentOrders: OrderType[];
    revenueByMonth: { month: string; revenue: number }[];
    topProducts: { product: ProductType; sales: number }[];
}
