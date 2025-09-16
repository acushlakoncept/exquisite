import { describe, expect, test } from 'vitest';
import {
  emailSchema,
  passwordSchema,
  nameSchema,
  phoneSchema,
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
  createProductSchema,
  updateProductSchema,
  productSearchSchema,
  addressSchema,
  addToCartSchema,
  updateCartItemSchema,
  createOrderSchema,
  updateOrderStatusSchema,
  initializePaymentSchema,
  verifyPaymentSchema,
  updateProfileSchema,
  changeEmailSchema,
  paginationSchema,
  orderSearchSchema,
  adminCreateUserSchema,
  adminUpdateUserSchema,
  validateSchema,
  validateSchemaSafe,
} from './validation';

describe('emailSchema', () => {
  test('validates correct email addresses', () => {
    expect(emailSchema.safeParse('test@example.com').success).toBe(true);
    expect(emailSchema.safeParse('user.name@domain.co.uk').success).toBe(true);
  });

  test('rejects invalid email addresses', () => {
    expect(emailSchema.safeParse('invalid-email').success).toBe(false);
    expect(emailSchema.safeParse('test@').success).toBe(false);
    expect(emailSchema.safeParse('@example.com').success).toBe(false);
  });
});

describe('passwordSchema', () => {
  test('validates strong passwords', () => {
    expect(passwordSchema.safeParse('StrongPass123!').success).toBe(true);
    expect(passwordSchema.safeParse('MySecure1@').success).toBe(true);
  });

  test('rejects weak passwords', () => {
    expect(passwordSchema.safeParse('weak').success).toBe(false);
    expect(passwordSchema.safeParse('12345678').success).toBe(false);
    expect(passwordSchema.safeParse('password').success).toBe(false);
  });
});

describe('nameSchema', () => {
  test('validates correct names', () => {
    expect(nameSchema.safeParse('John').success).toBe(true);
    expect(nameSchema.safeParse('Mary Jane').success).toBe(true);
  });

  test('rejects invalid names', () => {
    expect(nameSchema.safeParse('').success).toBe(false);
    expect(nameSchema.safeParse('John123').success).toBe(false);
    expect(nameSchema.safeParse('John@Doe').success).toBe(false);
  });
});

describe('phoneSchema', () => {
  test('validates Nigerian phone numbers', () => {
    expect(phoneSchema.safeParse('08012345678').success).toBe(true);
    expect(phoneSchema.safeParse('+2348012345678').success).toBe(true);
    expect(phoneSchema.safeParse('2348012345678').success).toBe(true);
  });

  test('rejects invalid phone numbers', () => {
    expect(phoneSchema.safeParse('1234567890').success).toBe(false);
    expect(phoneSchema.safeParse('0801234567').success).toBe(false);
  });
});

describe('loginSchema', () => {
  test('validates correct login data', () => {
    const validData = {
      email: 'test@example.com',
      password: 'password123',
    };
    expect(loginSchema.safeParse(validData).success).toBe(true);
  });

  test('rejects invalid login data', () => {
    const invalidData = {
      email: 'invalid-email',
      password: '',
    };
    expect(loginSchema.safeParse(invalidData).success).toBe(false);
  });
});

describe('registerSchema', () => {
  test('validates correct registration data', () => {
    const validData = {
      email: 'test@example.com',
      password: 'StrongPass123!',
      firstName: 'John',
      lastName: 'Doe',
      phone: '08012345678',
    };
    expect(registerSchema.safeParse(validData).success).toBe(true);
  });

  test('rejects invalid registration data', () => {
    const invalidData = {
      email: 'invalid-email',
      password: 'weak',
      firstName: '',
      lastName: 'Doe',
    };
    expect(registerSchema.safeParse(invalidData).success).toBe(false);
  });
});

describe('createProductSchema', () => {
  test('validates correct product data', () => {
    const validData = {
      name: 'Banana Bread',
      description: 'Delicious homemade banana bread with natural ingredients',
      price: 2500,
      category: 'banana-bread',
      images: ['https://example.com/image1.jpg'],
      stockQuantity: 50,
    };
    expect(createProductSchema.safeParse(validData).success).toBe(true);
  });

  test('rejects invalid product data', () => {
    const invalidData = {
      name: '',
      description: 'Short',
      price: -100,
      category: 'invalid-category',
      images: [],
      stockQuantity: -10,
    };
    expect(createProductSchema.safeParse(invalidData).success).toBe(false);
  });
});

describe('addressSchema', () => {
  test('validates correct address data', () => {
    const validData = {
      street: '123 Main Street',
      city: 'Lagos',
      state: 'Lagos',
      postalCode: '100001',
      country: 'Nigeria',
    };
    expect(addressSchema.safeParse(validData).success).toBe(true);
  });

  test('rejects invalid address data', () => {
    const invalidData = {
      street: '',
      city: 'Lagos',
      state: 'InvalidState',
      postalCode: '',
    };
    expect(addressSchema.safeParse(invalidData).success).toBe(false);
  });
});

describe('addToCartSchema', () => {
  test('validates correct cart data', () => {
    const validData = {
      productId: '123e4567-e89b-12d3-a456-426614174000',
      quantity: 2,
    };
    expect(addToCartSchema.safeParse(validData).success).toBe(true);
  });

  test('rejects invalid cart data', () => {
    const invalidData = {
      productId: 'invalid-uuid',
      quantity: 0,
    };
    expect(addToCartSchema.safeParse(invalidData).success).toBe(false);
  });
});

describe('createOrderSchema', () => {
  test('validates correct order data', () => {
    const validData = {
      items: [
        {
          productId: '123e4567-e89b-12d3-a456-426614174000',
          quantity: 2,
        },
      ],
      shippingAddress: {
        street: '123 Main Street',
        city: 'Lagos',
        state: 'Lagos',
        postalCode: '100001',
        country: 'Nigeria',
      },
      paymentMethod: 'paystack',
    };
    expect(createOrderSchema.safeParse(validData).success).toBe(true);
  });

  test('rejects empty order', () => {
    const invalidData = {
      items: [],
      shippingAddress: {
        street: '123 Main Street',
        city: 'Lagos',
        state: 'Lagos',
        postalCode: '100001',
        country: 'Nigeria',
      },
      paymentMethod: 'paystack',
    };
    expect(createOrderSchema.safeParse(invalidData).success).toBe(false);
  });
});

describe('productSearchSchema', () => {
  test('validates correct search parameters', () => {
    const validData = {
      query: 'banana bread',
      category: 'banana-bread',
      minPrice: 1000,
      maxPrice: 5000,
      inStock: true,
      sortBy: 'price',
      sortOrder: 'asc',
      page: 1,
      limit: 20,
    };
    expect(productSearchSchema.safeParse(validData).success).toBe(true);
  });

  test('accepts partial search parameters', () => {
    const partialData = {
      query: 'banana',
      page: 1,
    };
    expect(productSearchSchema.safeParse(partialData).success).toBe(true);
  });
});

describe('paginationSchema', () => {
  test('validates correct pagination data', () => {
    const validData = {
      page: 2,
      limit: 20,
    };
    expect(paginationSchema.safeParse(validData).success).toBe(true);
  });

  test('applies default values', () => {
    const result = paginationSchema.safeParse({});
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.page).toBe(1);
      expect(result.data.limit).toBe(20);
    }
  });
});

describe('validateSchema', () => {
  test('validates data successfully', () => {
    const schema = emailSchema;
    const result = validateSchema(schema, 'test@example.com');
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toBe('test@example.com');
    }
  });

  test('returns validation errors', () => {
    const schema = emailSchema;
    const result = validateSchema(schema, 'invalid-email');
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors).toBeDefined();
      expect(result.errors.issues).toBeDefined();
      expect(Array.isArray(result.errors.issues)).toBe(true);
      expect(result.errors.issues.length).toBeGreaterThan(0);
      expect(result.errors.issues[0].path).toEqual([]);
      expect(result.errors.issues[0].message).toContain('Invalid email');
    }
  });
});

describe('validateSchemaSafe', () => {
  test('validates data successfully', () => {
    const schema = emailSchema;
    const result = validateSchemaSafe(schema, 'test@example.com');
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toBe('test@example.com');
    }
  });

  test('returns validation errors', () => {
    const schema = emailSchema;
    const result = validateSchemaSafe(schema, 'invalid-email');
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toBeDefined();
    }
  });
});
