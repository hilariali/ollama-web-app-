import React from 'react';
import Chat from './components/Chat';
// import TestComponent from './components/TestComponent';
// import SimpleChat from './components/SimpleChat';

const App: React.FC = () => {
  console.log('App component loaded');
  
  return (
    <div className="App" style={{ padding: '20px' }}>
      <h1 style={{ color: '#333', marginBottom: '20px' }}>Ollama Web App</h1>
      {/* <TestComponent /> */}
      {/* <SimpleChat /> */}
      <Chat />
    </div>
  );
};

export default App;