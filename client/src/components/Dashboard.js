import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({
    totalSessions: 0,
    avgAccuracy: 0,
    letterSessions: 0,
    numberSessions: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const res = await axios.get('/api/practice/stats');
      setStats(res.data);
    } catch (err) {
      console.error('Error loading stats:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="card text-center">
        <h2>Loading your progress...</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px 0' }}>
      <div className="card text-center">
        <h1 className="mb-20">Welcome back, {user?.name}! 👋</h1>
        <p className="dyslexia-friendly">
          Ready to practice your writing skills? Choose what you'd like to work on today.
        </p>
      </div>

      {/* Practice Options */}
      <div className="grid">
        <div className="card text-center">
          <h2>📝 Practice Letters</h2>
          <p className="dyslexia-friendly mb-20">
            Practice writing uppercase and lowercase letters from A-Z and a-z
          </p>
          <Link to="/practice/letters" className="btn btn-success">
            Start Letter Practice
          </Link>
        </div>

        <div className="card text-center">
          <h2>🔢 Practice Numbers</h2>
          <p className="dyslexia-friendly mb-20">
            Practice writing numbers from 0-9
          </p>
          <Link to="/practice/numbers" className="btn btn-success">
            Start Number Practice
          </Link>
        </div>
      </div>

      {/* Statistics */}
      <div className="card">
        <h2 className="text-center mb-20">Your Progress 📊</h2>
        <div className="grid">
          <div className="text-center">
            <h3 style={{ fontSize: '36px', color: '#667eea', marginBottom: '10px' }}>
              {stats.totalSessions}
            </h3>
            <p>Total Practice Sessions</p>
          </div>
          
          <div className="text-center">
            <h3 style={{ fontSize: '36px', color: '#4facfe', marginBottom: '10px' }}>
              {stats.avgAccuracy}%
            </h3>
            <p>Average Accuracy</p>
          </div>
          
          <div className="text-center">
            <h3 style={{ fontSize: '36px', color: '#f093fb', marginBottom: '10px' }}>
              {stats.letterSessions}
            </h3>
            <p>Letter Sessions</p>
          </div>
          
          <div className="text-center">
            <h3 style={{ fontSize: '36px', color: '#f5576c', marginBottom: '10px' }}>
              {stats.numberSessions}
            </h3>
            <p>Number Sessions</p>
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="card">
        <h2 className="text-center mb-20">💡 Practice Tips</h2>
        <div className="dyslexia-friendly">
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '15px', padding: '10px', background: '#f8f9fa', borderRadius: '8px' }}>
              🎯 <strong>Take your time:</strong> Focus on accuracy rather than speed
            </li>
            <li style={{ marginBottom: '15px', padding: '10px', background: '#f8f9fa', borderRadius: '8px' }}>
              🔄 <strong>Practice regularly:</strong> Even 10 minutes a day can make a big difference
            </li>
            <li style={{ marginBottom: '15px', padding: '10px', background: '#f8f9fa', borderRadius: '8px' }}>
              ✨ <strong>Celebrate progress:</strong> Every improvement, no matter how small, is worth celebrating
            </li>
            <li style={{ marginBottom: '15px', padding: '10px', background: '#f8f9fa', borderRadius: '8px' }}>
              🎨 <strong>Use the drawing area:</strong> Draw the characters as you see them written
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 