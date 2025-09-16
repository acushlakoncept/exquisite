import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import app from '../src/index';
describe('Backend API', () => {
    let server;
    beforeAll(() => {
        server = app.listen(0); // Use random port for testing
    });
    afterAll(() => {
        server.close();
    });
    describe('Health Check', () => {
        it('should return health status', async () => {
            const response = await request(app)
                .get('/health')
                .expect(200);
            expect(response.body).toMatchObject({
                success: true,
                status: 'healthy',
                message: 'Exquisite Edibles API is running',
            });
            expect(response.body.timestamp).toBeDefined();
        });
        it('should return detailed health status', async () => {
            const response = await request(app)
                .get('/health/detailed')
                .expect(200);
            expect(response.body).toMatchObject({
                success: true,
                status: 'healthy',
                uptime: expect.any(Number),
                memory: expect.objectContaining({
                    used: expect.any(Number),
                    total: expect.any(Number),
                }),
            });
        });
    });
    describe('API Root', () => {
        it('should return API information', async () => {
            const response = await request(app)
                .get('/api/v1')
                .expect(200);
            expect(response.body).toMatchObject({
                success: true,
                message: 'Exquisite Edibles API',
                version: 'v1',
                endpoints: expect.objectContaining({
                    health: '/health',
                    auth: '/api/v1/auth',
                    products: '/api/v1/products',
                }),
            });
        });
    });
    describe('404 Handler', () => {
        it('should return 404 for non-existent routes', async () => {
            const response = await request(app)
                .get('/non-existent-route')
                .expect(404);
            expect(response.body).toMatchObject({
                success: false,
                error: expect.objectContaining({
                    message: expect.stringContaining('not found'),
                }),
            });
        });
    });
    describe('CORS', () => {
        it('should include CORS headers', async () => {
            const response = await request(app)
                .get('/health')
                .expect(200);
            expect(response.headers['access-control-allow-origin']).toBeDefined();
        });
    });
});
//# sourceMappingURL=index.test.js.map