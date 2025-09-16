import { beforeAll, afterAll, beforeEach } from 'vitest';
// Global test setup
beforeAll(() => {
    // Set test environment variables
    process.env.NODE_ENV = 'test';
    process.env.PORT = '0'; // Use random port for testing
    process.env.JWT_SECRET = 'test-jwt-secret';
    process.env.SESSION_SECRET = 'test-session-secret';
    process.env.DATABASE_URL = 'file:./test.db';
    process.env.CORS_ORIGIN = 'http://localhost:3000';
    process.env.LOG_LEVEL = 'error'; // Reduce log noise during tests
});
afterAll(() => {
    // Cleanup after all tests
});
beforeEach(() => {
    // Reset any global state before each test
});
//# sourceMappingURL=setup.js.map