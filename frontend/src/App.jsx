import React from 'react';

// DEBUG: Simple test to verify React is rendering
function App() {
  return (
    <div style={{
      padding: '40px',
      fontSize: '24px',
      color: 'red',
      fontWeight: 'bold',
      textAlign: 'center',
      backgroundColor: '#fffacd',
      minHeight: '100vh'
    }}>
      <h1>✅ DEBUG: App is Rendering!</h1>
      <p>If you see this message, React is working.</p>
      <p style={{ fontSize: '14px', color: 'blue', marginTop: '20px' }}>
        Check browser console (F12) for JavaScript errors.
      </p>
    </div>
  );
}

export default App;