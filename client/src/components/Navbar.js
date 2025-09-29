import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, logout, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      padding: '1rem 0',
      boxShadow: '0 2px 20px rgba(0, 0, 0, 0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <Link to="/" style={{
            textDecoration: 'none',
            color: '#333',
            fontSize: '24px',
            fontWeight: 'bold'
          }}>
            ✏️ Dyslexia Practice
          </Link>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {isAuthenticated ? (
              <>
                <span style={{ color: '#666' }}>
                  Welcome, {user?.name}!
                </span>
                <Link to="/dashboard" className="btn btn-secondary">
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="btn">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn">
                  Login
                </Link>
                <Link to="/register" className="btn btn-secondary">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 