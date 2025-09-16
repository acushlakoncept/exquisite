import { Router } from 'express';
import { config } from '../config';
// Import route modules
import healthRoutes from './health';
import authRoutes from './auth';
import productRoutes from './products';
import cartRoutes from './cart';
import orderRoutes from './orders';
import paymentRoutes from './payments';
import userRoutes from './users';
const router = Router();
// API version prefix
const apiPrefix = `${config.API_PREFIX}/${config.API_VERSION}`;
// Health check route (no version prefix)
router.use('/health', healthRoutes);
// API routes with version prefix
router.use(`${apiPrefix}/auth`, authRoutes);
router.use(`${apiPrefix}/products`, productRoutes);
router.use(`${apiPrefix}/cart`, cartRoutes);
router.use(`${apiPrefix}/orders`, orderRoutes);
router.use(`${apiPrefix}/payments`, paymentRoutes);
router.use(`${apiPrefix}/users`, userRoutes);
// Root API route
router.get(apiPrefix, (_req, res) => {
    res.json({
        success: true,
        message: 'Exquisite Edibles API',
        version: config.API_VERSION,
        timestamp: new Date().toISOString(),
        endpoints: {
            health: '/health',
            auth: `${apiPrefix}/auth`,
            products: `${apiPrefix}/products`,
            cart: `${apiPrefix}/cart`,
            orders: `${apiPrefix}/orders`,
            payments: `${apiPrefix}/payments`,
            users: `${apiPrefix}/users`,
        },
    });
});
export default router;
//# sourceMappingURL=index.js.map