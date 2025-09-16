import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import { config, validateConfig } from './config';
import { corsMiddleware, preflightHandler } from './middleware/cors';
import { errorHandler, notFoundHandler, requestLogger } from './middleware/error';
import { rateLimit } from './middleware/validation';
import routes from './routes';
// Validate configuration
validateConfig();
const app = express();
// Security middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            scriptSrc: ["'self'"],
            imgSrc: ["'self'", "data:", "https:"],
        },
    },
    crossOriginEmbedderPolicy: false,
}));
// CORS middleware
app.use(corsMiddleware);
app.use(preflightHandler);
// Compression middleware
app.use(compression());
// Rate limiting
app.use(rateLimit(config.RATE_LIMIT.MAX_REQUESTS, config.RATE_LIMIT.WINDOW_MS));
// Logging middleware
if (config.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}
else {
    app.use(morgan(config.LOG_FORMAT));
}
// Request logging
app.use(requestLogger);
// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
// Static files (for uploaded images)
app.use('/uploads', express.static('uploads'));
// API routes
app.use(routes);
// 404 handler
app.use(notFoundHandler);
// Error handling middleware (must be last)
app.use(errorHandler);
// Start server
const server = app.listen(config.PORT, config.HOST, () => {
    console.log(`🚀 Exquisite Edibles Backend Server running on http://${config.HOST}:${config.PORT}`);
    console.log(`📊 Environment: ${config.NODE_ENV}`);
    console.log(`🔗 API Base URL: http://${config.HOST}:${config.PORT}${config.API_PREFIX}/${config.API_VERSION}`);
    console.log(`❤️  Health Check: http://${config.HOST}:${config.PORT}/health`);
});
// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM received, shutting down gracefully');
    server.close(() => {
        console.log('Process terminated');
        process.exit(0);
    });
});
process.on('SIGINT', () => {
    console.log('SIGINT received, shutting down gracefully');
    server.close(() => {
        console.log('Process terminated');
        process.exit(0);
    });
});
export default app;
//# sourceMappingURL=index.js.map