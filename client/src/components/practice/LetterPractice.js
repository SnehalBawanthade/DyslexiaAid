import React from 'react';
import { Link } from 'react-router-dom';

const LetterPractice = () => {
  const uppercaseLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const lowercaseLetters = 'abcdefghijklmnopqrstuvwxyz'.split('');

  return (
    <div style={{ padding: '40px 0' }}>
      <div className="card text-center">
        <h1 className="mb-20">📝 Letter Practice</h1>
        <p className="dyslexia-friendly">
          Choose a letter to practice writing. Click on any letter to start practicing!
        </p>
      </div>

      {/* Uppercase Letters */}
      <div className="card">
        <h2 className="text-center mb-20">Uppercase Letters (A-Z)</h2>
        <div className="character-grid">
          {uppercaseLetters.map(letter => (
            <Link
              key={letter}
              to={`/practice/letter/${letter}`}
              className="character-card"
              style={{ textDecoration: 'none' }}
            >
              {letter}
            </Link>
          ))}
        </div>
      </div>

      {/* Lowercase Letters */}
      <div className="card">
        <h2 className="text-center mb-20">Lowercase Letters (a-z)</h2>
        <div className="character-grid">
          {lowercaseLetters.map(letter => (
            <Link
              key={letter}
              to={`/practice/letter/${letter}`}
              className="character-card"
              style={{ textDecoration: 'none' }}
            >
              {letter}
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

export default LetterPractice; 