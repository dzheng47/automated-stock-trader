// server/app.js
import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';

import userRoutes from './routes/user.js';
import stockRoutes from './routes/stock.js';
import portfolioRoutes from './routes/portfolio.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB if not already connected
if (mongoose.connection.readyState === 0) {
  mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));
}

// Mount routes
app.use('/api/users', userRoutes); // Handles signup/login
app.use('/api', stockRoutes);      // Handles /stock-quote and /order
app.use('/api',     portfolioRoutes);

export default app;
