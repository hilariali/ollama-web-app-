import { Router, Application } from 'express';
import llmController from '../controllers/llmController';

const router = Router();

// Chat endpoints
router.post('/chat', llmController.handleChat);
router.post('/generate', llmController.generate);

// Utility endpoints
router.get('/models', llmController.getModels);
router.get('/health', llmController.healthCheck);

// Legacy endpoint for backward compatibility
router.post('/message', llmController.handleChat);

export function setRoutes(app: Application): void {
    app.use('/api', router);
}