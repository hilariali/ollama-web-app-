import React from 'react';
import { ChatMessage } from '@/types';

interface MessageListProps {
  messages: ChatMessage[];
  loading?: boolean;
}

const MessageList: React.FC<MessageListProps> = ({ messages, loading = false }) => {
  const formatTime = (timestamp: Date) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div style={{ 
      flex: 1,
      overflowY: 'auto',
      padding: '20px',
      backgroundColor: 'white',
      borderRadius: '8px',
      border: '1px solid #ddd'
    }}>
      {messages.length === 0 && (
        <div style={{ 
          textAlign: 'center', 
          color: '#666',
          fontStyle: 'italic',
          padding: '20px'
        }}>
          No messages yet. Start a conversation!
        </div>
      )}
      
      {messages.map((message) => (
        <div 
          key={message.id} 
          style={{ 
            marginBottom: '15px',
            display: 'flex',
            flexDirection: message.role === 'user' ? 'row-reverse' : 'row'
          }}
        >
          <div style={{
            maxWidth: '80%',
            padding: '10px 15px',
            borderRadius: '18px',
            backgroundColor: message.role === 'user' ? '#007bff' : '#f1f1f1',
            color: message.role === 'user' ? 'white' : 'black'
          }}>
            <div style={{ fontSize: '14px', fontWeight: 'normal' }}>
              {message.content}
            </div>
            <div style={{ 
              fontSize: '10px', 
              marginTop: '5px',
              opacity: 0.7,
              textAlign: message.role === 'user' ? 'right' : 'left'
            }}>
              {formatTime(message.timestamp)}
            </div>
          </div>
        </div>
      ))}
      
      {loading && (
        <div style={{ 
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px',
          color: '#666'
        }}>
          <div style={{
            width: '20px',
            height: '20px',
            border: '2px solid #f3f3f3',
            borderTop: '2px solid #007bff',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }}></div>
          Assistant is typing...
        </div>
      )}

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default MessageList;