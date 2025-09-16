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

// TypeScript types derived from Zod schemas
export type Product = z.infer<typeof ProductSchema>;
export type ProductCategory = z.infer<typeof ProductCategorySchema>;
export type User = z.infer<typeof UserSchema>;
export type CartItem = z.infer<typeof CartItemSchema>;
export type Order = z.infer<typeof OrderSchema>;
export type OrderItem = z.infer<typeof OrderItemSchema>;
export type OrderStatus = z.infer<typeof OrderStatusSchema>;
export type PaymentStatus = z.infer<typeof PaymentStatusSchema>;
export type PaymentMethod = z.infer<typeof PaymentMethodSchema>;
export type Address = z.infer<typeof AddressSchema>;
export type ApiResponse<T = any> = z.infer<typeof ApiResponseSchema> & { data?: T };
export type PaginatedResponse<T> = z.infer<typeof PaginatedResponseSchema> & { data?: T[] };

// Additional types for form inputs and API requests
export type CreateProductInput = Omit<Product, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateProductInput = Partial<CreateProductInput>;

export type CreateUserInput = Omit<User, 'id' | 'isEmailVerified' | 'createdAt' | 'updatedAt'>;
export type UpdateUserInput = Partial<CreateUserInput>;

export type CreateOrderInput = Omit<Order, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateOrderInput = Partial<Pick<Order, 'status' | 'paymentStatus'>>;

export type LoginInput = {
  email: string;
  password: string;
};

export type RegisterInput = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
};

export type PasswordResetInput = {
  email: string;
};

export type PasswordResetConfirmInput = {
  token: string;
  password: string;
};

export type ChangePasswordInput = {
  currentPassword: string;
  newPassword: string;
};

// Image handling types
export type ProductImage = {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
  order: number;
};

export type ImageUploadResult = {
  url: string;
  publicId: string;
  width: number;
  height: number;
  format: string;
};

// Search and filter types
export type ProductSearchParams = {
  query?: string;
  category?: ProductCategory;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sortBy?: 'name' | 'price' | 'createdAt' | 'popularity';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
};

export type OrderSearchParams = {
  status?: OrderStatus;
  paymentStatus?: PaymentStatus;
  userId?: string;
  startDate?: Date;
  endDate?: Date;
  page?: number;
  limit?: number;
};

// Error types
export type ValidationError = {
  field: string;
  message: string;
  code: string;
};

export type ApiError = {
  message: string;
  code: string;
  statusCode: number;
  details?: ValidationError[];
};

// Configuration types
export type DatabaseConfig = {
  url: string;
  ssl?: boolean;
  pool?: {
    min: number;
    max: number;
  };
};

export type CloudinaryConfig = {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
};

export type PaymentConfig = {
  paystack: {
    secretKey: string;
    publicKey: string;
    webhookSecret: string;
  };
  monnify: {
    apiKey: string;
    contractCode: string;
    webhookSecret: string;
  };
};

export type EmailConfig = {
  host: string;
  port: number;
  user: string;
  password: string;
  from: string;
};

export type AppConfig = {
  nodeEnv: 'development' | 'test' | 'production';
  port: number;
  apiVersion: string;
  jwtSecret: string;
  jwtExpiresIn: string;
  sessionSecret: string;
  frontendUrl: string;
  database: DatabaseConfig;
  cloudinary: CloudinaryConfig;
  payment: PaymentConfig;
  email: EmailConfig;
};
