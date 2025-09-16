// Core types for Exquisite Edibles e-commerce platform
import { z } from 'zod';
// Zod schemas for validation
export const ProductCategorySchema = z.enum([
    'granola',
    'greek-yogurt',
    'yogurt-drinks',
    'parfaits',
    'fresh-juices',
    'banana-bread',
    'salads',
    'honey',
    'date-syrup',
    'trail-mix',
    'coconut-shavings'
]);
export const OrderStatusSchema = z.enum([
    'pending',
    'confirmed',
    'processing',
    'shipped',
    'delivered',
    'cancelled'
]);
export const PaymentStatusSchema = z.enum([
    'pending',
    'paid',
    'failed',
    'refunded'
]);
export const PaymentMethodSchema = z.enum([
    'paystack',
    'monnify'
]);
export const AddressSchema = z.object({
    street: z.string().min(1, 'Street address is required'),
    city: z.string().min(1, 'City is required'),
    state: z.string().min(1, 'State is required'),
    postalCode: z.string().min(1, 'Postal code is required'),
    country: z.string().min(1, 'Country is required').default('Nigeria'),
});
export const ProductSchema = z.object({
    id: z.string().uuid(),
    name: z.string().min(1, 'Product name is required'),
    description: z.string().min(10, 'Description must be at least 10 characters'),
    price: z.number().positive('Price must be positive'),
    currency: z.literal('NGN'),
    category: ProductCategorySchema,
    images: z.array(z.string().url()).min(1, 'At least one image is required'),
    inStock: z.boolean(),
    stockQuantity: z.number().int().min(0, 'Stock quantity cannot be negative'),
    createdAt: z.date(),
    updatedAt: z.date(),
});
export const UserSchema = z.object({
    id: z.string().uuid(),
    email: z.string().email('Invalid email format'),
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    phone: z.string().optional(),
    isEmailVerified: z.boolean(),
    createdAt: z.date(),
    updatedAt: z.date(),
});
export const CartItemSchema = z.object({
    id: z.string().uuid(),
    productId: z.string().uuid(),
    quantity: z.number().int().min(1, 'Quantity must be at least 1'),
    price: z.number().positive('Price must be positive'),
});
export const OrderItemSchema = z.object({
    id: z.string().uuid(),
    productId: z.string().uuid(),
    quantity: z.number().int().min(1, 'Quantity must be at least 1'),
    price: z.number().positive('Price must be positive'),
    product: ProductSchema,
});
export const OrderSchema = z.object({
    id: z.string().uuid(),
    userId: z.string().uuid(),
    items: z.array(OrderItemSchema).min(1, 'Order must have at least one item'),
    totalAmount: z.number().positive('Total amount must be positive'),
    currency: z.literal('NGN'),
    status: OrderStatusSchema,
    shippingAddress: AddressSchema,
    paymentStatus: PaymentStatusSchema,
    paymentMethod: PaymentMethodSchema,
    createdAt: z.date(),
    updatedAt: z.date(),
});
export const ApiResponseSchema = z.object({
    success: z.boolean(),
    data: z.any().optional(),
    message: z.string().optional(),
    error: z.string().optional(),
});
export const PaginatedResponseSchema = z.object({
    success: z.boolean(),
    data: z.array(z.any()).optional(),
    message: z.string().optional(),
    error: z.string().optional(),
    pagination: z.object({
        page: z.number().int().min(1),
        limit: z.number().int().min(1).max(100),
        total: z.number().int().min(0),
        totalPages: z.number().int().min(0),
    }),
});
//# sourceMappingURL=types.js.map