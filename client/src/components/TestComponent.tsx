import React from 'react';

const TestComponent: React.FC = () => {
  return (
    <div style={{
      padding: '20px',
      backgroundColor: '#f0f0f0',
      margin: '20px',
      borderRadius: '8px'
    }}>
      <h2>Test Component</h2>
      <p>If you can see this, React is working correctly!</p>
      <button onClick={() => alert('Button clicked!')}>
        Test Button
      </button>
    </div>
  );
};

export default TestComponent;