import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import healthRouter from './routes/health.js';
import authRoutes from './routes/authRoutes.js';
import postsRoutes from './routes/userRoutes.js';

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(morgan('dev'));

// CORS configuration
app.use(
  cors({
    origin: true, // Allow all origins for demo
    credentials: true,
  })
);

// Routes
app.use('/api/health', healthRouter);
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/posts', postsRoutes);

// Root
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'Social Media API' });
});

// 404 handler
app.all('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Can't find ${req.originalUrl} on this server!`,
  });
});

export default app;
