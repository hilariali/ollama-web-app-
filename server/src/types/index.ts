// Common types shared between client and server

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

export interface ChatRequest {
  model: string;
  messages: ChatMessage[];
  temperature?: number;
  max_tokens?: number;
}

export interface ChatResponse {
  message: ChatMessage;
  done: boolean;
  total_duration?: number;
  load_duration?: number;
  prompt_eval_count?: number;
  eval_count?: number;
  eval_duration?: number;
}

export interface GenerateRequest {
  model: string;
  prompt: string;
  temperature?: number;
}

export interface GenerateResponse {
  response: string;
  done: boolean;
  total_duration?: number;
  load_duration?: number;
  prompt_eval_count?: number;
  eval_count?: number;
  eval_duration?: number;
}

export interface Model {
  name: string;
  modified_at: string;
  size: number;
  digest: string;
  details: {
    format: string;
    family: string;
    families?: string[];
    parameter_size: string;
    quantization_level: string;
  };
}

export interface ModelsResponse {
  models: Model[];
}

export interface HealthResponse {
  status: string;
  ollama_running: boolean;
  message?: string;
}

export interface ErrorResponse {
  error: string;
  message?: string;
}

// Legacy types for backward compatibility
export interface RequestBody {
  userId: string;
  message: string;
}

export interface ResponseBody {
  response: string;
  timestamp: Date;
}