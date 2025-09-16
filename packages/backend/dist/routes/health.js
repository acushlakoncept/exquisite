import { Router } from 'express';
import { config } from '../config';
const router = Router();
// Basic health check
router.get('/', (_req, res) => {
    res.json({
        success: true,
        status: 'healthy',
        message: 'Exquisite Edibles API is running',
        timestamp: new Date().toISOString(),
        environment: config.NODE_ENV,
        version: config.API_VERSION,
    });
});
// Detailed health check
router.get('/detailed', (_req, res) => {
    const healthCheck = {
        success: true,
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: config.NODE_ENV,
        version: config.API_VERSION,
        memory: {
            used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
            total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
            external: Math.round(process.memoryUsage().external / 1024 / 1024),
        },
        system: {
            platform: process.platform,
            arch: process.arch,
            nodeVersion: process.version,
        },
        config: {
            port: config.PORT,
            host: config.HOST,
            corsOrigin: config.CORS_ORIGIN,
            databaseUrl: config.DATABASE_URL ? 'configured' : 'not configured',
        },
    };
    res.json(healthCheck);
});
// Readiness check (for Kubernetes/Docker)
router.get('/ready', (_req, res) => {
    // Add database connection check here when implemented
    res.json({
        success: true,
        status: 'ready',
        timestamp: new Date().toISOString(),
    });
});
// Liveness check (for Kubernetes/Docker)
router.get('/live', (_req, res) => {
    res.json({
        success: true,
        status: 'alive',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
    });
});
export default router;
//# sourceMappingURL=health.js.map