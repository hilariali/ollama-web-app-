import { Request, Response } from 'express';
import { ollamaService, OllamaMessage } from '../services/ollamaService';

class LlmController {
    /**
     * Handle chat messages
     */
    async handleChat(req: Request, res: Response): Promise<void> {
        try {
            const { model, messages, temperature, max_tokens } = req.body;
            
            if (!model || !messages || !Array.isArray(messages)) {
                res.status(400).json({ 
                    error: 'Invalid request. Model and messages array are required.' 
                });
                return;
            }

            const response = await ollamaService.chat({
                model,
                messages,
                temperature,
                max_tokens
            });

            res.json(response);
        } catch (error: any) {
            console.error('Chat error:', error);
            res.status(500).json({ 
                error: 'Failed to process chat request',
                message: error.message 
            });
        }
    }

    /**
     * Get available models
     */
    async getModels(req: Request, res: Response): Promise<void> {
        try {
            const models = await ollamaService.getModels();
            res.json(models);
        } catch (error: any) {
            console.error('Models error:', error);
            res.status(500).json({ 
                error: 'Failed to fetch models',
                message: error.message 
            });
        }
    }

    /**
     * Health check for Ollama service
     */
    async healthCheck(req: Request, res: Response): Promise<void> {
        try {
            const isHealthy = await ollamaService.healthCheck();
            res.json({ 
                ollama_running: isHealthy,
                status: isHealthy ? 'OK' : 'Ollama not accessible'
            });
        } catch (error: any) {
            console.error('Health check error:', error);
            res.status(500).json({ 
                ollama_running: false,
                status: 'Error checking Ollama status',
                message: error.message 
            });
        }
    }

    /**
     * Simple text generation
     */
    async generate(req: Request, res: Response): Promise<void> {
        try {
            const { model, prompt, temperature } = req.body;
            
            if (!model || !prompt) {
                res.status(400).json({ 
                    error: 'Invalid request. Model and prompt are required.' 
                });
                return;
            }

            const response = await ollamaService.generate(model, prompt, temperature);
            res.json(response);
        } catch (error: any) {
            console.error('Generate error:', error);
            res.status(500).json({ 
                error: 'Failed to generate text',
                message: error.message 
            });
        }
    }
}

export default new LlmController();