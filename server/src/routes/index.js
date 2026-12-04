import { Router } from 'express';
import mongoose from 'mongoose';
import todoRoutes from './todo.routes.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    uptime: process.uptime(),
  });
});

router.use('/todos', todoRoutes);

export default router;
