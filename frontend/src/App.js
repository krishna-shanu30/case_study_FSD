import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  if (isAuthenticated) {
    return <Dashboard setIsAuthenticated={setIsAuthenticated} />;
  }

  return (
    <div>
      {!showRegister ? (
        <Login setIsAuthenticated={setIsAuthenticated} />
      ) : (
        <Register setIsAuthenticated={setIsAuthenticated} />
      )}
      
      <div className="container" style={{ textAlign: 'center', marginTop: '20px' }}>
        <p>
          {showRegister 
            ? "Already have an account? "
            : "Don't have an account? "}
          <button 
            onClick={() => setShowRegister(!showRegister)}
            style={{
              background: 'none',
              border: 'none',
              color: '#007bff',
              cursor: 'pointer',
              textDecoration: 'underline'
            }}
          >
            {showRegister ? 'Sign in here' : 'Sign up here'}
          </button>
        </p>
      </div>
    </div>
  );
}

export default App;
