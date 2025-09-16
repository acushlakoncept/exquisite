// Validation schemas and utilities for Exquisite Edibles
import { z } from 'zod';
import { VALIDATION_RULES } from './constants';

// Common validation schemas
export const emailSchema = z
  .string()
  .email('Invalid email format')
  .max(VALIDATION_RULES.EMAIL.MAX_LENGTH, 'Email is too long');

export const passwordSchema = z
  .string()
  .min(VALIDATION_RULES.PASSWORD.MIN_LENGTH, 'Password must be at least 8 characters')
  .max(VALIDATION_RULES.PASSWORD.MAX_LENGTH, 'Password is too long')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/\d/, 'Password must contain at least one number')
  .regex(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character');

export const nameSchema = z
  .string()
  .min(VALIDATION_RULES.NAME.MIN_LENGTH, 'Name is required')
  .max(VALIDATION_RULES.NAME.MAX_LENGTH, 'Name is too long')
  .regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces');

export const phoneSchema = z
  .string()
  .min(VALIDATION_RULES.PHONE.MIN_LENGTH, 'Phone number is too short')
  .max(VALIDATION_RULES.PHONE.MAX_LENGTH, 'Phone number is too long')
  .regex(/^(\+234|234|0)?[789][01]\d{8}$/, 'Invalid Nigerian phone number format');

// Authentication schemas
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required'),
});

export const registerSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  firstName: nameSchema,
  lastName: nameSchema,
  phone: phoneSchema.optional(),
});

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1, 'Reset token is required'),
  password: passwordSchema,
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: passwordSchema,
});

// Product schemas
export const createProductSchema = z.object({
  name: z
    .string()
    .min(VALIDATION_RULES.PRODUCT.NAME_MIN_LENGTH, 'Product name is required')
    .max(VALIDATION_RULES.PRODUCT.NAME_MAX_LENGTH, 'Product name is too long'),
  description: z
    .string()
    .min(VALIDATION_RULES.PRODUCT.DESCRIPTION_MIN_LENGTH, 'Description must be at least 10 characters')
    .max(VALIDATION_RULES.PRODUCT.DESCRIPTION_MAX_LENGTH, 'Description is too long'),
  price: z
    .number()
    .min(VALIDATION_RULES.PRODUCT.PRICE_MIN, 'Price must be positive')
    .max(VALIDATION_RULES.PRODUCT.PRICE_MAX, 'Price is too high'),
  category: z.enum([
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
    'coconut-shavings',
  ]),
  images: z.array(z.string().url()).min(1, 'At least one image is required'),
  stockQuantity: z
    .number()
    .int()
    .min(VALIDATION_RULES.PRODUCT.STOCK_MIN, 'Stock quantity cannot be negative')
    .max(VALIDATION_RULES.PRODUCT.STOCK_MAX, 'Stock quantity is too high'),
});

export const updateProductSchema = createProductSchema.partial();

export const productSearchSchema = z.object({
  query: z.string().optional(),
  category: z.string().optional(),
  minPrice: z.number().min(0).optional(),
  maxPrice: z.number().min(0).optional(),
  inStock: z.boolean().optional(),
  sortBy: z.enum(['name', 'price', 'createdAt', 'popularity']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
  page: z.number().int().min(1).optional(),
  limit: z.number().int().min(1).max(100).optional(),
});

// Address schemas
export const addressSchema = z.object({
  street: z.string().min(1, 'Street address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.enum([
    'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
    'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe', 'Imo', 'Jigawa',
    'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger',
    'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'
  ], { message: 'Invalid state' }),
  postalCode: z.string().min(1, 'Postal code is required'),
  country: z.string().default('Nigeria'),
});

// Cart schemas
export const addToCartSchema = z.object({
  productId: z.string().uuid('Invalid product ID'),
  quantity: z.number().int().min(1, 'Quantity must be at least 1'),
});

export const updateCartItemSchema = z.object({
  quantity: z.number().int().min(1, 'Quantity must be at least 1'),
});

// Order schemas
export const createOrderSchema = z.object({
  items: z.array(z.object({
    productId: z.string().uuid('Invalid product ID'),
    quantity: z.number().int().min(1, 'Quantity must be at least 1'),
  })).min(VALIDATION_RULES.ORDER.ITEMS_MIN, 'Order must have at least one item')
    .max(VALIDATION_RULES.ORDER.ITEMS_MAX, 'Too many items in order'),
  shippingAddress: addressSchema,
  paymentMethod: z.enum(['paystack', 'monnify']),
});

export const updateOrderStatusSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']),
});

// Payment schemas
export const initializePaymentSchema = z.object({
  orderId: z.string().uuid('Invalid order ID'),
  paymentMethod: z.enum(['paystack', 'monnify']),
});

export const verifyPaymentSchema = z.object({
  reference: z.string().min(1, 'Payment reference is required'),
});

// User profile schemas
export const updateProfileSchema = z.object({
  firstName: nameSchema.optional(),
  lastName: nameSchema.optional(),
  phone: phoneSchema.optional(),
});

export const changeEmailSchema = z.object({
  newEmail: emailSchema,
  password: z.string().min(1, 'Password is required'),
});

// File upload schemas
export const imageUploadSchema = z.object({
  file: z.instanceof(File, { message: 'File is required' }),
  folder: z.string().optional(),
});

// Pagination schema
export const paginationSchema = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
});

// Query parameter schemas
export const orderSearchSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']).optional(),
  paymentStatus: z.enum(['pending', 'paid', 'failed', 'refunded']).optional(),
  userId: z.string().uuid().optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  page: z.number().int().min(1).optional(),
  limit: z.number().int().min(1).max(100).optional(),
});

// Admin schemas
export const adminCreateUserSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  firstName: nameSchema,
  lastName: nameSchema,
  phone: phoneSchema.optional(),
  role: z.enum(['user', 'admin', 'moderator']).default('user'),
});

export const adminUpdateUserSchema = z.object({
  firstName: nameSchema.optional(),
  lastName: nameSchema.optional(),
  phone: phoneSchema.optional(),
  role: z.enum(['user', 'admin', 'moderator']).optional(),
  isEmailVerified: z.boolean().optional(),
});

// Validation helper functions
export const validateSchema = <T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { success: true; data: T } | { success: false; errors: z.ZodError } => {
  try {
    const result = schema.parse(data);
    return { success: true, data: result };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, errors: error };
    }
    throw error;
  }
};

export const validateSchemaSafe = <T>(
  schema: z.ZodSchema<T>,
  data: unknown
): z.SafeParseReturnType<unknown, T> => {
  return schema.safeParse(data);
};

// Type exports for use in other files
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type ProductSearchInput = z.infer<typeof productSearchSchema>;
export type AddressInput = z.infer<typeof addressSchema>;
export type AddToCartInput = z.infer<typeof addToCartSchema>;
export type UpdateCartItemInput = z.infer<typeof updateCartItemSchema>;
export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>;
export type InitializePaymentInput = z.infer<typeof initializePaymentSchema>;
export type VerifyPaymentInput = z.infer<typeof verifyPaymentSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type ChangeEmailInput = z.infer<typeof changeEmailSchema>;
export type ImageUploadInput = z.infer<typeof imageUploadSchema>;
export type PaginationInput = z.infer<typeof paginationSchema>;
export type OrderSearchInput = z.infer<typeof orderSearchSchema>;
export type AdminCreateUserInput = z.infer<typeof adminCreateUserSchema>;
export type AdminUpdateUserInput = z.infer<typeof adminUpdateUserSchema>;
