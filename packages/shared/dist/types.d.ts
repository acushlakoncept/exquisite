import { z } from 'zod';
export declare const ProductCategorySchema: z.ZodEnum<["granola", "greek-yogurt", "yogurt-drinks", "parfaits", "fresh-juices", "banana-bread", "salads", "honey", "date-syrup", "trail-mix", "coconut-shavings"]>;
export declare const OrderStatusSchema: z.ZodEnum<["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"]>;
export declare const PaymentStatusSchema: z.ZodEnum<["pending", "paid", "failed", "refunded"]>;
export declare const PaymentMethodSchema: z.ZodEnum<["paystack", "monnify"]>;
export declare const AddressSchema: z.ZodObject<{
    street: z.ZodString;
    city: z.ZodString;
    state: z.ZodString;
    postalCode: z.ZodString;
    country: z.ZodDefault<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
}, {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country?: string | undefined;
}>;
export declare const ProductSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    description: z.ZodString;
    price: z.ZodNumber;
    currency: z.ZodLiteral<"NGN">;
    category: z.ZodEnum<["granola", "greek-yogurt", "yogurt-drinks", "parfaits", "fresh-juices", "banana-bread", "salads", "honey", "date-syrup", "trail-mix", "coconut-shavings"]>;
    images: z.ZodArray<z.ZodString, "many">;
    inStock: z.ZodBoolean;
    stockQuantity: z.ZodNumber;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    id: string;
    name: string;
    description: string;
    price: number;
    currency: "NGN";
    category: "granola" | "greek-yogurt" | "yogurt-drinks" | "parfaits" | "fresh-juices" | "banana-bread" | "salads" | "honey" | "date-syrup" | "trail-mix" | "coconut-shavings";
    images: string[];
    inStock: boolean;
    stockQuantity: number;
    createdAt: Date;
    updatedAt: Date;
}, {
    id: string;
    name: string;
    description: string;
    price: number;
    currency: "NGN";
    category: "granola" | "greek-yogurt" | "yogurt-drinks" | "parfaits" | "fresh-juices" | "banana-bread" | "salads" | "honey" | "date-syrup" | "trail-mix" | "coconut-shavings";
    images: string[];
    inStock: boolean;
    stockQuantity: number;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const UserSchema: z.ZodObject<{
    id: z.ZodString;
    email: z.ZodString;
    firstName: z.ZodString;
    lastName: z.ZodString;
    phone: z.ZodOptional<z.ZodString>;
    isEmailVerified: z.ZodBoolean;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    email: string;
    firstName: string;
    lastName: string;
    isEmailVerified: boolean;
    phone?: string | undefined;
}, {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    email: string;
    firstName: string;
    lastName: string;
    isEmailVerified: boolean;
    phone?: string | undefined;
}>;
export declare const CartItemSchema: z.ZodObject<{
    id: z.ZodString;
    productId: z.ZodString;
    quantity: z.ZodNumber;
    price: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    id: string;
    price: number;
    productId: string;
    quantity: number;
}, {
    id: string;
    price: number;
    productId: string;
    quantity: number;
}>;
export declare const OrderItemSchema: z.ZodObject<{
    id: z.ZodString;
    productId: z.ZodString;
    quantity: z.ZodNumber;
    price: z.ZodNumber;
    product: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        description: z.ZodString;
        price: z.ZodNumber;
        currency: z.ZodLiteral<"NGN">;
        category: z.ZodEnum<["granola", "greek-yogurt", "yogurt-drinks", "parfaits", "fresh-juices", "banana-bread", "salads", "honey", "date-syrup", "trail-mix", "coconut-shavings"]>;
        images: z.ZodArray<z.ZodString, "many">;
        inStock: z.ZodBoolean;
        stockQuantity: z.ZodNumber;
        createdAt: z.ZodDate;
        updatedAt: z.ZodDate;
    }, "strip", z.ZodTypeAny, {
        id: string;
        name: string;
        description: string;
        price: number;
        currency: "NGN";
        category: "granola" | "greek-yogurt" | "yogurt-drinks" | "parfaits" | "fresh-juices" | "banana-bread" | "salads" | "honey" | "date-syrup" | "trail-mix" | "coconut-shavings";
        images: string[];
        inStock: boolean;
        stockQuantity: number;
        createdAt: Date;
        updatedAt: Date;
    }, {
        id: string;
        name: string;
        description: string;
        price: number;
        currency: "NGN";
        category: "granola" | "greek-yogurt" | "yogurt-drinks" | "parfaits" | "fresh-juices" | "banana-bread" | "salads" | "honey" | "date-syrup" | "trail-mix" | "coconut-shavings";
        images: string[];
        inStock: boolean;
        stockQuantity: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
}, "strip", z.ZodTypeAny, {
    id: string;
    price: number;
    productId: string;
    quantity: number;
    product: {
        id: string;
        name: string;
        description: string;
        price: number;
        currency: "NGN";
        category: "granola" | "greek-yogurt" | "yogurt-drinks" | "parfaits" | "fresh-juices" | "banana-bread" | "salads" | "honey" | "date-syrup" | "trail-mix" | "coconut-shavings";
        images: string[];
        inStock: boolean;
        stockQuantity: number;
        createdAt: Date;
        updatedAt: Date;
    };
}, {
    id: string;
    price: number;
    productId: string;
    quantity: number;
    product: {
        id: string;
        name: string;
        description: string;
        price: number;
        currency: "NGN";
        category: "granola" | "greek-yogurt" | "yogurt-drinks" | "parfaits" | "fresh-juices" | "banana-bread" | "salads" | "honey" | "date-syrup" | "trail-mix" | "coconut-shavings";
        images: string[];
        inStock: boolean;
        stockQuantity: number;
        createdAt: Date;
        updatedAt: Date;
    };
}>;
export declare const OrderSchema: z.ZodObject<{
    id: z.ZodString;
    userId: z.ZodString;
    items: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        productId: z.ZodString;
        quantity: z.ZodNumber;
        price: z.ZodNumber;
        product: z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
            description: z.ZodString;
            price: z.ZodNumber;
            currency: z.ZodLiteral<"NGN">;
            category: z.ZodEnum<["granola", "greek-yogurt", "yogurt-drinks", "parfaits", "fresh-juices", "banana-bread", "salads", "honey", "date-syrup", "trail-mix", "coconut-shavings"]>;
            images: z.ZodArray<z.ZodString, "many">;
            inStock: z.ZodBoolean;
            stockQuantity: z.ZodNumber;
            createdAt: z.ZodDate;
            updatedAt: z.ZodDate;
        }, "strip", z.ZodTypeAny, {
            id: string;
            name: string;
            description: string;
            price: number;
            currency: "NGN";
            category: "granola" | "greek-yogurt" | "yogurt-drinks" | "parfaits" | "fresh-juices" | "banana-bread" | "salads" | "honey" | "date-syrup" | "trail-mix" | "coconut-shavings";
            images: string[];
            inStock: boolean;
            stockQuantity: number;
            createdAt: Date;
            updatedAt: Date;
        }, {
            id: string;
            name: string;
            description: string;
            price: number;
            currency: "NGN";
            category: "granola" | "greek-yogurt" | "yogurt-drinks" | "parfaits" | "fresh-juices" | "banana-bread" | "salads" | "honey" | "date-syrup" | "trail-mix" | "coconut-shavings";
            images: string[];
            inStock: boolean;
            stockQuantity: number;
            createdAt: Date;
            updatedAt: Date;
        }>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        price: number;
        productId: string;
        quantity: number;
        product: {
            id: string;
            name: string;
            description: string;
            price: number;
            currency: "NGN";
            category: "granola" | "greek-yogurt" | "yogurt-drinks" | "parfaits" | "fresh-juices" | "banana-bread" | "salads" | "honey" | "date-syrup" | "trail-mix" | "coconut-shavings";
            images: string[];
            inStock: boolean;
            stockQuantity: number;
            createdAt: Date;
            updatedAt: Date;
        };
    }, {
        id: string;
        price: number;
        productId: string;
        quantity: number;
        product: {
            id: string;
            name: string;
            description: string;
            price: number;
            currency: "NGN";
            category: "granola" | "greek-yogurt" | "yogurt-drinks" | "parfaits" | "fresh-juices" | "banana-bread" | "salads" | "honey" | "date-syrup" | "trail-mix" | "coconut-shavings";
            images: string[];
            inStock: boolean;
            stockQuantity: number;
            createdAt: Date;
            updatedAt: Date;
        };
    }>, "many">;
    totalAmount: z.ZodNumber;
    currency: z.ZodLiteral<"NGN">;
    status: z.ZodEnum<["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"]>;
    shippingAddress: z.ZodObject<{
        street: z.ZodString;
        city: z.ZodString;
        state: z.ZodString;
        postalCode: z.ZodString;
        country: z.ZodDefault<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        street: string;
        city: string;
        state: string;
        postalCode: string;
        country: string;
    }, {
        street: string;
        city: string;
        state: string;
        postalCode: string;
        country?: string | undefined;
    }>;
    paymentStatus: z.ZodEnum<["pending", "paid", "failed", "refunded"]>;
    paymentMethod: z.ZodEnum<["paystack", "monnify"]>;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";
    id: string;
    currency: "NGN";
    createdAt: Date;
    updatedAt: Date;
    userId: string;
    items: {
        id: string;
        price: number;
        productId: string;
        quantity: number;
        product: {
            id: string;
            name: string;
            description: string;
            price: number;
            currency: "NGN";
            category: "granola" | "greek-yogurt" | "yogurt-drinks" | "parfaits" | "fresh-juices" | "banana-bread" | "salads" | "honey" | "date-syrup" | "trail-mix" | "coconut-shavings";
            images: string[];
            inStock: boolean;
            stockQuantity: number;
            createdAt: Date;
            updatedAt: Date;
        };
    }[];
    totalAmount: number;
    shippingAddress: {
        street: string;
        city: string;
        state: string;
        postalCode: string;
        country: string;
    };
    paymentStatus: "pending" | "paid" | "failed" | "refunded";
    paymentMethod: "paystack" | "monnify";
}, {
    status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";
    id: string;
    currency: "NGN";
    createdAt: Date;
    updatedAt: Date;
    userId: string;
    items: {
        id: string;
        price: number;
        productId: string;
        quantity: number;
        product: {
            id: string;
            name: string;
            description: string;
            price: number;
            currency: "NGN";
            category: "granola" | "greek-yogurt" | "yogurt-drinks" | "parfaits" | "fresh-juices" | "banana-bread" | "salads" | "honey" | "date-syrup" | "trail-mix" | "coconut-shavings";
            images: string[];
            inStock: boolean;
            stockQuantity: number;
            createdAt: Date;
            updatedAt: Date;
        };
    }[];
    totalAmount: number;
    shippingAddress: {
        street: string;
        city: string;
        state: string;
        postalCode: string;
        country?: string | undefined;
    };
    paymentStatus: "pending" | "paid" | "failed" | "refunded";
    paymentMethod: "paystack" | "monnify";
}>;
export declare const ApiResponseSchema: z.ZodObject<{
    success: z.ZodBoolean;
    data: z.ZodOptional<z.ZodAny>;
    message: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    success: boolean;
    message?: string | undefined;
    data?: any;
    error?: string | undefined;
}, {
    success: boolean;
    message?: string | undefined;
    data?: any;
    error?: string | undefined;
}>;
export declare const PaginatedResponseSchema: z.ZodObject<{
    success: z.ZodBoolean;
    data: z.ZodOptional<z.ZodArray<z.ZodAny, "many">>;
    message: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodString>;
    pagination: z.ZodObject<{
        page: z.ZodNumber;
        limit: z.ZodNumber;
        total: z.ZodNumber;
        totalPages: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    }, {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    }>;
}, "strip", z.ZodTypeAny, {
    success: boolean;
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
    message?: string | undefined;
    data?: any[] | undefined;
    error?: string | undefined;
}, {
    success: boolean;
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
    message?: string | undefined;
    data?: any[] | undefined;
    error?: string | undefined;
}>;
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
export type ApiResponse<T = any> = z.infer<typeof ApiResponseSchema> & {
    data?: T;
};
export type PaginatedResponse<T> = z.infer<typeof PaginatedResponseSchema> & {
    data?: T[];
};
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
//# sourceMappingURL=types.d.ts.map