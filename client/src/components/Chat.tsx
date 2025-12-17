import React, { useState, useEffect } from 'react';
import MessageInput from './MessageInput';
import MessageList from './MessageList';
import ApiService from '@/services/api';
import { ChatMessage, ChatState } from '@/types';

const Chat: React.FC = () => {
  const [chatState, setChatState] = useState<ChatState>({
    messages: [],
    isLoading: false,
    error: null,
    selectedModel: '',
    models: []
  });

  // Load models on component mount
  useEffect(() => {
    loadModels();
    checkHealth();
  }, []);

  const loadModels = async () => {
    try {
      const response = await ApiService.getModels();
      const models = response.models || [];
      setChatState(prev => ({
        ...prev,
        models,
        selectedModel: models.length > 0 ? models[0].name : ''
      }));
    } catch (error) {
      console.error('Error loading models:', error);
      setChatState(prev => ({
        ...prev,
        error: 'Failed to load models. Make sure Ollama is running.'
      }));
    }
  };

  const checkHealth = async () => {
    try {
      const health = await ApiService.healthCheck();
      if (!health.ollama_running) {
        setChatState(prev => ({
          ...prev,
          error: 'Ollama is not running. Please start Ollama first.'
        }));
      }
    } catch (error) {
      setChatState(prev => ({
        ...prev,
        error: 'Cannot connect to server. Make sure the server is running.'
      }));
    }
  };

  const handleSendMessage = async (content: string) => {
    if (!chatState.selectedModel) {
      setChatState(prev => ({
        ...prev,
        error: 'No model selected. Please select a model first.'
      }));
      return;
    }

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date()
    };

    setChatState(prev => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isLoading: true,
      error: null
    }));

    try {
      const response = await ApiService.sendChat({
        model: chatState.selectedModel,
        messages: [...chatState.messages, userMessage]
      });

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.message.content,
        timestamp: new Date()
      };

      setChatState(prev => ({
        ...prev,
        messages: [...prev.messages, assistantMessage],
        isLoading: false
      }));
    } catch (error) {
      console.error('Error sending message:', error);
      setChatState(prev => ({
        ...prev,
        isLoading: false,
        error: 'Failed to get response. Please try again.'
      }));
    }
  };

  const handleModelChange = (modelName: string) => {
    setChatState(prev => ({
      ...prev,
      selectedModel: modelName
    }));
  };

  const clearMessages = () => {
    setChatState(prev => ({
      ...prev,
      messages: []
    }));
  };

  return (
    <div style={{ 
      height: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      maxWidth: '800px',
      margin: '0 auto',
      padding: '20px'
    }}>
      {/* Header */}
      <div style={{ 
        marginBottom: '20px',
        padding: '20px',
        backgroundColor: '#f5f5f5',
        borderRadius: '8px'
      }}>
        <h1>Ollama Web Chat</h1>
        
        {/* Model Selector */}
        <div style={{ marginTop: '10px' }}>
          <label htmlFor="model-select" style={{ marginRight: '10px' }}>
            Model:
          </label>
          <select
            id="model-select"
            value={chatState.selectedModel}
            onChange={(e) => handleModelChange(e.target.value)}
            style={{ padding: '5px', marginRight: '10px' }}
          >
            {chatState.models.map((model) => (
              <option key={model.name} value={model.name}>
                {model.name}
              </option>
            ))}
          </select>
          
          <button 
            onClick={clearMessages}
            style={{ 
              padding: '5px 10px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Clear Chat
          </button>
        </div>

        {/* Error Display */}
        {chatState.error && (
          <div style={{ 
            marginTop: '10px',
            padding: '10px',
            backgroundColor: '#f8d7da',
            color: '#721c24',
            borderRadius: '4px'
          }}>
            {chatState.error}
          </div>
        )}
      </div>

      {/* Chat Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <MessageList 
          messages={chatState.messages} 
          loading={chatState.isLoading} 
        />
        <MessageInput 
          onSendMessage={handleSendMessage} 
          disabled={chatState.isLoading || !chatState.selectedModel}
        />
      </div>
    </div>
  );
};

export default Chat;