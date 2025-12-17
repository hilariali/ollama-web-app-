import axios from 'axios';
import { 
  ChatRequest, 
  ChatResponse, 
  ModelsResponse, 
  HealthResponse, 
  ChatMessage 
} from '@/types';

// Get server URL from environment or use default
// Use relative path to allow proxying (works for local and network access)
const API_BASE_URL = import.meta.env.VITE_API_URL || '';
const API_URL = `${API_BASE_URL}/api`;

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  timeout: 30000, // 30 seconds for LLM responses
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export class ApiService {
  /**
   * Send chat message to Ollama
   */
  static async sendChat(request: ChatRequest): Promise<ChatResponse> {
    const response = await api.post<ChatResponse>('/chat', request);
    return response.data;
  }

  /**
   * Get available models from Ollama
   */
  static async getModels(): Promise<ModelsResponse> {
    const response = await api.get<ModelsResponse>('/models');
    return response.data;
  }

  /**
   * Check server and Ollama health
   */
  static async healthCheck(): Promise<HealthResponse> {
    const response = await api.get<HealthResponse>('/health');
    return response.data;
  }

  /**
   * Generate text using Ollama (alternative to chat)
   */
  static async generate(model: string, prompt: string, temperature?: number): Promise<any> {
    const response = await api.post('/generate', {
      model,
      prompt,
      temperature
    });
    return response.data;
  }
}

// Legacy functions for backward compatibility
export const sendMessage = async (message: string, model: string = 'llama2'): Promise<any> => {
  const chatMessage: ChatMessage = {
    id: Date.now().toString(),
    role: 'user',
    content: message,
    timestamp: new Date()
  };

  return ApiService.sendChat({
    model,
    messages: [chatMessage]
  });
};

export const getMessages = async (): Promise<any> => {
  // This endpoint doesn't exist in our current implementation
  // but kept for compatibility
  throw new Error('getMessages endpoint not implemented');
};

export default ApiService;