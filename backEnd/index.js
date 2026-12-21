
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import connectDB from './config/db.config.js';
import { validateEnvironment } from './config/env.config.js';
import { apiLimiter, securityHeaders } from './config/security.config.js';
import { errorHandlerMiddleware } from './middlewares/error.middlewares.js';
import apiRoutes from './routes/index.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// ==========================================
// 1. SECURITY CONFIGURATION
// ==========================================

app.set('trust proxy', 1);
app.disable('x-powered-by');

// ==========================================
// 2. CORS CONFIGURATION
// ==========================================

const allowedOrigins = (
  process.env.CLIENT_ORIGIN ||
  'http://localhost:3000,http://127.0.0.1:3000'
)
  .split(',')
  .map(origin => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean);

const corsOptions = {
  origin: (origin, callback) => {

    // Allow requests without origin (Postman, server-to-server)
    if (!origin) {
      return callback(null, true);
    }

    const normalizedOrigin = origin.replace(/\/+$/, '');

    // Check allowed frontend origins
    if (allowedOrigins.includes(normalizedOrigin)) {
      return callback(null, true);
    }

    // Allow local development
    if (
      /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(normalizedOrigin)
    ) {
      return callback(null, true);
    }

    console.error('CORS blocked origin:', origin);

    return callback(
      new Error(`CORS blocked for origin: ${origin}`)
    );
  },

  credentials: true,

  methods: [
    'GET',
    'POST',
    'PUT',
    'PATCH',
    'DELETE',
    'OPTIONS'
  ],

  allowedHeaders: [
    'Content-Type',
    'Authorization'
  ]
};

// CORS must execute before routes and other middleware
app.use(cors(corsOptions));

// ==========================================
// 3. SECURITY MIDDLEWARE
// ==========================================

app.use(securityHeaders);

// ==========================================
// 4. BODY PARSER AND RATE LIMITER
// ==========================================

app.use(express.json({ limit: '2mb' }));

app.use('/api', apiLimiter);

// ==========================================
// 5. API ROUTES
// ==========================================

app.use('/api', apiRoutes);

// ==========================================
// 6. HEALTH CHECK
// ==========================================

app.get('/', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'Resumely ATS Enterprise REST API',
    version: '1.0.0',
    message: 'Backend is running successfully',
    endpoints: {
      auth: '/api/auth',
      analyses: '/api/analyses',
      analyze: '/api/analyze'
    }
  });
});

// ==========================================
// 7. 404 HANDLER
// ==========================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `API route ${req.originalUrl} not found.`
  });
});

// ==========================================
// 8. CENTRALIZED ERROR HANDLER
// ==========================================

app.use(errorHandlerMiddleware);

// ==========================================
// 9. START SERVER
// ==========================================

const startServer = async () => {
  try {
    console.log('Validating environment...');

    validateEnvironment();

    console.log('Connecting to MongoDB...');

    await connectDB();

    console.log('MongoDB connection successful');

    const server = app.listen(PORT, '0.0.0.0', () => {
      console.log(
        `Resumely server running on port ${PORT}`
      );
    });

    server.on('error', (error) => {
      console.error('HTTP server error:', error.message);
      process.exit(1);
    });

  } catch (error) {
    console.error(
      'Application startup failed:',
      error.message
    );

    process.exit(1);
  }
};

startServer();
