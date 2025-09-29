import React from 'react';
import { Link } from 'react-router-dom';

const NumberPractice = () => {
  const numbers = '0123456789'.split('');

  return (
    <div style={{ padding: '40px 0' }}>
      <div className="card text-center">
        <h1 className="mb-20">🔢 Number Practice</h1>
        <p className="dyslexia-friendly">
          Choose a number to practice writing. Click on any number to start practicing!
        </p>
      </div>

      {/* Numbers */}
      <div className="card">
        <h2 className="text-center mb-20">Numbers (0-9)</h2>
        <div className="character-grid">
          {numbers.map(number => (
            <Link
              key={number}
              to={`/practice/number/${number}`}
              className="character-card"
              style={{ textDecoration: 'none' }}
            >
              {number}
            </Link>
          ))}
        </div>
      </div>

      {/* Back to Dashboard */}
      <div className="text-center mt-20">
        <Link to="/dashboard" className="btn btn-secondary">
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default NumberPractice; 