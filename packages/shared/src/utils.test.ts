import { describe, expect, test } from 'vitest';
import {
  formatCurrency,
  formatDate,
  formatDateTime,
  formatRelativeTime,
  generateId,
  generateUUID,
  validateEmail,
  validatePhoneNumber,
  validatePassword,
  slugify,
  capitalize,
  capitalizeWords,
  truncateText,
  calculateTotal,
  calculateTax,
  calculateDiscount,
  roundToNearestNaira,
  groupBy,
  sortBy,
  uniqueBy,
  omit,
  pick,
  validateWithZod,
  buildProductSearchQuery,
  buildOrderSearchQuery,
  createApiError,
  isApiError,
  generateImageAltText,
  getImageUrl,
  isDevelopment,
  isProduction,
  isTest,
  sleep,
  retry,
  createCacheKey,
  calculatePagination,
} from './utils';
import { z } from 'zod';

describe('formatCurrency', () => {
  test('formats Nigerian Naira correctly', () => {
    expect(formatCurrency(1500)).toBe('₦1,500.00');
    expect(formatCurrency(1500, 'NGN')).toBe('₦1,500.00');
  });

  test('handles zero amount', () => {
    expect(formatCurrency(0)).toBe('₦0.00');
  });

  test('handles large amounts', () => {
    expect(formatCurrency(1000000)).toBe('₦1,000,000.00');
  });
});

describe('formatDate', () => {
  test('formats date correctly', () => {
    const date = new Date('2024-01-15T10:30:00Z');
    expect(formatDate(date)).toBe('15 January 2024');
  });
});

describe('formatDateTime', () => {
  test('formats date and time correctly', () => {
    const date = new Date('2024-01-15T10:30:00Z');
    expect(formatDateTime(date)).toBe('15 January 2024 at 10:30');
  });
});

describe('formatRelativeTime', () => {
  test('shows "just now" for recent times', () => {
    const now = new Date();
    expect(formatRelativeTime(now)).toBe('just now');
  });

  test('shows minutes ago', () => {
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    expect(formatRelativeTime(fiveMinutesAgo)).toBe('5 minutes ago');
  });

  test('shows hours ago', () => {
    const twoHoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000);
    expect(formatRelativeTime(twoHoursAgo)).toBe('2 hours ago');
  });
});

describe('generateId', () => {
  test('generates a string ID', () => {
    const id = generateId();
    expect(typeof id).toBe('string');
    expect(id.length).toBeGreaterThan(0);
  });

  test('generates unique IDs', () => {
    const id1 = generateId();
    const id2 = generateId();
    expect(id1).not.toBe(id2);
  });
});

describe('generateUUID', () => {
  test('generates a valid UUID format', () => {
    const uuid = generateUUID();
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    expect(uuid).toMatch(uuidRegex);
  });

  test('generates unique UUIDs', () => {
    const uuid1 = generateUUID();
    const uuid2 = generateUUID();
    expect(uuid1).not.toBe(uuid2);
  });
});

describe('validateEmail', () => {
  test('validates correct email addresses', () => {
    expect(validateEmail('test@example.com')).toBe(true);
    expect(validateEmail('user.name@domain.co.uk')).toBe(true);
  });

  test('rejects invalid email addresses', () => {
    expect(validateEmail('invalid-email')).toBe(false);
    expect(validateEmail('test@')).toBe(false);
    expect(validateEmail('@example.com')).toBe(false);
  });
});

describe('validatePhoneNumber', () => {
  test('validates Nigerian phone numbers', () => {
    expect(validatePhoneNumber('08012345678')).toBe(true);
    expect(validatePhoneNumber('+2348012345678')).toBe(true);
    expect(validatePhoneNumber('2348012345678')).toBe(true);
  });

  test('rejects invalid phone numbers', () => {
    expect(validatePhoneNumber('1234567890')).toBe(false);
    expect(validatePhoneNumber('0801234567')).toBe(false);
  });
});

describe('validatePassword', () => {
  test('validates strong passwords', () => {
    const result = validatePassword('StrongPass123!');
    expect(result.isValid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test('rejects weak passwords', () => {
    const result = validatePassword('weak');
    expect(result.isValid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });
});

describe('slugify', () => {
  test('converts text to slug format', () => {
    expect(slugify('Hello World!')).toBe('hello-world');
    expect(slugify('Product Name & Description')).toBe('product-name-description');
  });
});

describe('capitalize', () => {
  test('capitalizes first letter', () => {
    expect(capitalize('hello')).toBe('Hello');
    expect(capitalize('HELLO')).toBe('Hello');
  });
});

describe('capitalizeWords', () => {
  test('capitalizes each word', () => {
    expect(capitalizeWords('hello world')).toBe('Hello World');
    expect(capitalizeWords('HELLO WORLD')).toBe('Hello World');
  });
});

describe('truncateText', () => {
  test('truncates long text', () => {
    expect(truncateText('This is a long text', 10)).toBe('This is a...');
  });

  test('returns original text if shorter than limit', () => {
    expect(truncateText('Short', 10)).toBe('Short');
  });
});

describe('calculateTotal', () => {
  test('calculates total correctly', () => {
    const items = [
      { price: 100, quantity: 2 },
      { price: 50, quantity: 3 },
    ];
    expect(calculateTotal(items)).toBe(350);
  });
});

describe('calculateTax', () => {
  test('calculates tax correctly', () => {
    expect(calculateTax(1000)).toBe(75); // 7.5% VAT
    expect(calculateTax(1000, 0.1)).toBe(100); // 10% tax
  });
});

describe('calculateDiscount', () => {
  test('calculates discount correctly', () => {
    expect(calculateDiscount(1000, 10)).toBe(100); // 10% discount
    expect(calculateDiscount(1000, 25)).toBe(250); // 25% discount
  });
});

describe('roundToNearestNaira', () => {
  test('rounds to nearest naira', () => {
    expect(roundToNearestNaira(1500.75)).toBe(1501);
    expect(roundToNearestNaira(1500.25)).toBe(1500);
  });
});

describe('groupBy', () => {
  test('groups array by key', () => {
    const items = [
      { category: 'food', name: 'apple' },
      { category: 'food', name: 'banana' },
      { category: 'drink', name: 'water' },
    ];
    const grouped = groupBy(items, 'category');
    expect(grouped.food).toHaveLength(2);
    expect(grouped.drink).toHaveLength(1);
  });
});

describe('sortBy', () => {
  test('sorts array by key', () => {
    const items = [
      { name: 'Charlie', age: 30 },
      { name: 'Alice', age: 25 },
      { name: 'Bob', age: 35 },
    ];
    const sorted = sortBy(items, 'name', 'asc');
    expect(sorted[0].name).toBe('Alice');
    expect(sorted[2].name).toBe('Charlie');
  });
});

describe('uniqueBy', () => {
  test('removes duplicates by key', () => {
    const items = [
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
      { id: 1, name: 'Alice' },
    ];
    const unique = uniqueBy(items, 'id');
    expect(unique).toHaveLength(2);
  });
});

describe('omit', () => {
  test('omits specified keys', () => {
    const obj = { a: 1, b: 2, c: 3 };
    const result = omit(obj, ['b']);
    expect(result).toEqual({ a: 1, c: 3 });
  });
});

describe('pick', () => {
  test('picks specified keys', () => {
    const obj = { a: 1, b: 2, c: 3 };
    const result = pick(obj, ['a', 'c']);
    expect(result).toEqual({ a: 1, c: 3 });
  });
});

describe('validateWithZod', () => {
  test('validates data successfully', () => {
    const schema = z.object({ name: z.string(), age: z.number() });
    const result = validateWithZod(schema, { name: 'John', age: 30 });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe('John');
    }
  });

  test('returns validation errors', () => {
    const schema = z.object({ name: z.string(), age: z.number() });
    const result = validateWithZod(schema, { name: 'John', age: 'invalid' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors).toHaveLength(1);
    }
  });
});

describe('buildProductSearchQuery', () => {
  test('builds query string correctly', () => {
    const params = {
      query: 'banana bread',
      category: 'banana-bread',
      minPrice: 1000,
      maxPrice: 5000,
      page: 1,
      limit: 20,
    };
    const query = buildProductSearchQuery(params);
    expect(query).toContain('q=banana+bread');
    expect(query).toContain('category=banana-bread');
    expect(query).toContain('minPrice=1000');
  });
});

describe('buildOrderSearchQuery', () => {
  test('builds order query string correctly', () => {
    const params = {
      status: 'pending',
      paymentStatus: 'paid',
      page: 1,
      limit: 10,
    };
    const query = buildOrderSearchQuery(params);
    expect(query).toContain('status=pending');
    expect(query).toContain('paymentStatus=paid');
  });
});

describe('createApiError', () => {
  test('creates API error object', () => {
    const error = createApiError('Test error', 400, 'VALIDATION_ERROR');
    expect(error.message).toBe('Test error');
    expect(error.statusCode).toBe(400);
    expect(error.code).toBe('VALIDATION_ERROR');
  });
});

describe('isApiError', () => {
  test('identifies API errors', () => {
    const error = createApiError('Test error');
    expect(isApiError(error)).toBe(true);
    expect(isApiError('not an error')).toBe(false);
  });
});

describe('generateImageAltText', () => {
  test('generates descriptive alt text', () => {
    const altText = generateImageAltText('Banana Bread', 'banana-bread');
    expect(altText).toBe('Banana Bread - Banana Bread product from Exquisite Edibles');
  });
});

describe('getImageUrl', () => {
  test('returns URL as-is if already absolute', () => {
    const url = 'https://example.com/image.jpg';
    expect(getImageUrl(url)).toBe(url);
  });
});

describe('environment utilities', () => {
  test('detects environment correctly', () => {
    // These tests depend on NODE_ENV being set
    expect(typeof isDevelopment()).toBe('boolean');
    expect(typeof isProduction()).toBe('boolean');
    expect(typeof isTest()).toBe('boolean');
  });
});

describe('sleep', () => {
  test('sleeps for specified duration', async () => {
    const start = Date.now();
    await sleep(100);
    const end = Date.now();
    expect(end - start).toBeGreaterThanOrEqual(100);
  });
});

describe('retry', () => {
  test('retries failed operations', async () => {
    let attempts = 0;
    const fn = async () => {
      attempts++;
      if (attempts < 2) throw new Error('Failed');
      return 'success';
    };
    
    const result = await retry(fn, 3, 10);
    expect(result).toBe('success');
    expect(attempts).toBe(2);
  });

  test('throws error after max attempts', async () => {
    const fn = async () => {
      throw new Error('Always fails');
    };
    
    await expect(retry(fn, 2, 10)).rejects.toThrow('Always fails');
  });
});

describe('createCacheKey', () => {
  test('creates cache key with prefix', () => {
    const key = createCacheKey('user', '123', 'profile');
    expect(key).toBe('user:123:profile');
  });
});

describe('calculatePagination', () => {
  test('calculates pagination correctly', () => {
    const result = calculatePagination(100, 2, 20);
    expect(result.page).toBe(2);
    expect(result.limit).toBe(20);
    expect(result.total).toBe(100);
    expect(result.totalPages).toBe(5);
    expect(result.offset).toBe(20);
    expect(result.hasNext).toBe(true);
    expect(result.hasPrev).toBe(true);
  });
});
