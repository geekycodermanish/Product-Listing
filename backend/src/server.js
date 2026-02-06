// server.js
const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const path = require("path");
require("express-async-errors");
const pino = require("pino");

const { connectDB, disconnectDB } = require("./app/config/init");
const { env } = require("./app/config/validateEnv");
const appMiddleware = require("./app/middleware/App.middleware");
const notFoundMiddleware = require("./app/middleware/NotFound.middleware");
const errorHandlerMiddleware = require("./app/middleware/ErrorHandler.middleware");

const userRoutes = require("./app/routes/v1/user/User.routes");
const adminUserRoutes = require("./app/routes/v1/admin/User.routes");
const productRoutes = require("./app/routes/v1/product/Product.routes");

// ------------------- LOGGER -------------------
const logger = pino({
    level: env.NODE_ENV === "production" ? "info" : "debug",
    transport: env.NODE_ENV !== "production" ? { target: "pino-pretty" } : undefined,
});

// ------------------- APP INIT -------------------
const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
    cors({
        origin: [
            process.env.FRONTEND_URL || "http://localhost:5173",
            "http://localhost:5174" // Additional port for development
        ],
        credentials: true,
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

// Rate limiter (basic DDOS protection) - using express-rate-limit for API routes
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: {
        success: false,
        message: "Too many requests, please try again later.",
    },
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});
app.use("/api", limiter);

// Logging middleware
app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));

// Application middleware
app.use(appMiddleware);

// Serve static files from uploads directory with CORS headers
app.use('/uploads', (req, res, next) => {
    res.header('Cross-Origin-Resource-Policy', 'cross-origin');
    res.header('Access-Control-Allow-Origin', process.env.FRONTEND_URL || 'http://localhost:5173');
    next();
}, express.static(path.join(__dirname, '../uploads')));


// ------------------- ROUTES -------------------

// Root route
app.get("/", (req, res) => {
    res.json({
        message: "Server is running!",
        status: "OK",
        timestamp: new Date().toISOString(),
        environment: env.NODE_ENV,
    });
});

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
    });
});

// API routes
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/admin", adminUserRoutes);
app.use("/api/v1/products", productRoutes);

// Not found handler
app.all("*", notFoundMiddleware);

// Global error handler
app.use(errorHandlerMiddleware);

// ------------------- SERVER START -------------------
const server = app.listen(env.PORT, async () => {
    logger.info(`✅ Server running on port ${env.PORT}`);
    logger.info(`🌍 Environment: ${env.NODE_ENV}`);
    await connectDB();
});

// ------------------- PROCESS HANDLERS -------------------

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
    logger.error(`UNHANDLED REJECTION 💥: ${err.name} - ${err.message}`);
    server.close(() => process.exit(1));
});

// Handle uncaught exceptions
process.on("uncaughtException", (err) => {
    logger.error(`UNCAUGHT EXCEPTION 💥: ${err.name} - ${err.message}`);
    process.exit(1);
});

// Graceful shutdown
process.on("SIGTERM", async () => {
    logger.info("👋 SIGTERM RECEIVED. Shutting down gracefully");
    server.close(async () => {
        await disconnectDB();
        logger.info("💥 Process terminated!");
    });
});