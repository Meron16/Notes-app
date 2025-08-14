import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import authRoutes from './routes/auth.routes.js';
import noteRoutes from './routes/note.routes.js';
import { notFound, errorHandler } from './middleware/error.middleware.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Root route for quick testing
app.get('/', (req, res) => res.json({ message: 'Notes API OK' }));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);

// Error middlewares
app.use(notFound);
app.use(errorHandler);

export default app;
