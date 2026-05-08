import { z } from 'zod';

export const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const registerSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').max(50),
    email: z.string().email('Invalid email address'),
    password: z
        .string()
        .min(8, 'Password must be at least 8 characters')
        .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
        .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
        .regex(/[0-9]/, 'Password must contain at least one number')
        .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
});

export const productSchema = z.object({
    name: z.string().min(2).max(200),
    description: z.string().min(10),
    shortDescription: z.string().max(300).optional(),
    price: z.number().positive(),
    comparePrice: z.number().positive().optional(),
    categoryId: z.string().cuid(),
    brand: z.string().optional(),
    ingredients: z.string().optional(),
    howToUse: z.string().optional(),
    stock: z.number().int().min(0),
    sku: z.string().optional(),
    featured: z.boolean().optional(),
    isNew: z.boolean().optional(),
    tags: z.array(z.string()).optional(),
    weight: z.number().positive().optional(),
    images: z.array(z.string().url()).min(1, 'At least one image is required'),
});

export const reviewSchema = z.object({
    productId: z.string().cuid(),
    rating: z.number().int().min(1).max(5),
    title: z.string().max(100).optional(),
    comment: z.string().min(10, 'Review must be at least 10 characters').max(1000),
});

export const addressSchema = z.object({
    label: z.string().optional(),
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    street: z.string().min(5, 'Street address is required'),
    city: z.string().min(2, 'City is required'),
    state: z.string().min(2, 'State is required'),
    zip: z.string().min(3, 'ZIP code is required'),
    country: z.string().default('US'),
    phone: z.string().optional(),
    isDefault: z.boolean().optional(),
});

export const couponSchema = z.object({
    code: z.string().min(3).max(20).toUpperCase(),
    type: z.enum(['PERCENTAGE', 'FIXED']),
    value: z.number().positive(),
    minPurchase: z.number().positive().optional(),
    maxDiscount: z.number().positive().optional(),
    usageLimit: z.number().int().positive().optional(),
    isActive: z.boolean().default(true),
    expiresAt: z.string().datetime().optional(),
});

export const contactSchema = z.object({
    name: z.string().min(2, 'Name is required'),
    email: z.string().email('Invalid email address'),
    subject: z.string().min(5, 'Subject is required'),
    message: z.string().min(10, 'Message must be at least 10 characters'),
});

export const newsletterSchema = z.object({
    email: z.string().email('Invalid email address'),
});

export const cartItemSchema = z.object({
    productId: z.string().cuid(),
    quantity: z.number().int().positive().default(1),
    variant: z.string().optional(),
});

export const orderSchema = z.object({
    shippingAddressId: z.string().cuid().optional(),
    shippingAddress: addressSchema.optional(),
    couponCode: z.string().optional(),
    notes: z.string().max(500).optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ProductInput = z.infer<typeof productSchema>;
export type ReviewInput = z.infer<typeof reviewSchema>;
export type AddressInput = z.infer<typeof addressSchema>;
export type CouponInput = z.infer<typeof couponSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type CartItemInput = z.infer<typeof cartItemSchema>;
export type OrderInput = z.infer<typeof orderSchema>;
