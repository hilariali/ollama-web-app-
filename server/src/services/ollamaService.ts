import axios from 'axios';

export interface OllamaMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface OllamaRequest {
  model: string;
  messages: OllamaMessage[];
  stream?: boolean;
  temperature?: number;
  max_tokens?: number;
}

export interface OllamaResponse {
  message: OllamaMessage;
  done: boolean;
  total_duration?: number;
  load_duration?: number;
  prompt_eval_count?: number;
  eval_count?: number;
  eval_duration?: number;
}

export class OllamaService {
  private baseUrl: string;

  constructor(baseUrl: string = 'http://localhost:11434') {
    this.baseUrl = baseUrl;
  }

  /**
   * Get list of available models from Ollama
   */
  async getModels(): Promise<any> {
    try {
      const response = await axios.get(`${this.baseUrl}/api/tags`);
      return response.data;
    } catch (error) {
      console.error('Error fetching models:', error);
      throw new Error('Failed to fetch available models from Ollama');
    }
  }

  /**
   * Send a chat message to Ollama and get response
   */
  async chat(request: OllamaRequest): Promise<OllamaResponse> {
    try {
      const response = await axios.post(`${this.baseUrl}/api/chat`, {
        model: request.model,
        messages: request.messages,
        stream: false, // For now, we'll use non-streaming
        options: {
          temperature: request.temperature || 0.7,
          num_predict: request.max_tokens || 1000,
        }
      });

      return response.data;
    } catch (error) {
      console.error('Error sending chat message:', error);
      throw new Error('Failed to get response from Ollama');
    }
  }

  /**
   * Check if Ollama is running and accessible
   */
  async healthCheck(): Promise<boolean> {
    try {
      const response = await axios.get(`${this.baseUrl}/api/tags`, {
        timeout: 5000
      });
      return response.status === 200;
    } catch (error) {
      console.error('Ollama health check failed:', error);
      return false;
    }
  }

  /**
   * Generate text completion using Ollama
   */
  async generate(model: string, prompt: string, temperature: number = 0.7): Promise<any> {
    try {
      const response = await axios.post(`${this.baseUrl}/api/generate`, {
        model,
        prompt,
        stream: false,
        options: {
          temperature
        }
      });

      return response.data;
    } catch (error) {
      console.error('Error generating text:', error);
      throw new Error('Failed to generate text with Ollama');
    }
  }
}

// Export a singleton instance
export const ollamaService = new OllamaService();