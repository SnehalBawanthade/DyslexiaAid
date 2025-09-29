import React, { useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { ReactSketchCanvas } from 'react-sketch-canvas';

const PracticeSession = () => {
  const { type, character } = useParams();
  const canvasRef = useRef(null);
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [hasDrawn, setHasDrawn] = useState(false);

  // Character display styles based on type
  const getCharacterStyle = () => {
    const baseStyle = {
      fontSize: '120px',
      fontWeight: 'bold',
      textAlign: 'center',
      margin: '20px 0',
      color: '#333'
    };

    if (type === 'letter') {
      return {
        ...baseStyle,
        fontFamily: 'Arial, sans-serif',
        color: '#667eea'
      };
    } else {
      return {
        ...baseStyle,
        fontFamily: 'Arial, sans-serif',
        color: '#f093fb'
      };
    }
  };

  const handleSubmit = async () => {
    if (!hasDrawn) {
      toast.warning('Please draw something before submitting!');
      return;
    }

    setLoading(true);
    try {
      console.log('🎨 Exporting drawing data...');
      const drawingData = await canvasRef.current.exportImage('png');
      console.log('📊 Drawing data length:', drawingData.length);
      
      console.log('📤 Sending to server...');
      const response = await axios.post('/api/practice/submit', {
        type,
        character,
        drawingData
      });

      console.log('✅ Server response:', response.data);
      console.log('Setting result state to:', response.data);
      setResult(response.data);
      console.log('Result state should now be:', response.data);
      toast.success('Practice session submitted successfully!');
    } catch (error) {
      console.error('❌ Error submitting practice:', error);
      console.error('Error details:', error.response?.data);
      toast.error('Failed to submit practice session');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    canvasRef.current.clearCanvas();
    setHasDrawn(false);
    setResult(null);
  };

  const handleCanvasChange = () => {
    console.log('🎨 Canvas changed - drawing detected');
    setHasDrawn(true);
  };

  const getFeedbackColor = (feedback) => {
    switch (feedback) {
      case 'excellent':
        return '#27ae60';
      case 'good':
        return '#f39c12';
      case 'needs_practice':
        return '#e74c3c';
      default:
        return '#333';
    }
  };

  return (
    <div style={{ padding: '40px 0' }}>
      <div className="card text-center">
        <h1 className="mb-20">
          {type === 'letter' ? '📝' : '🔢'} Practice {type === 'letter' ? 'Letter' : 'Number'}
        </h1>
        <p className="dyslexia-friendly">
          Look at the character below and try to draw it in the canvas area.
        </p>
      </div>

      <div className="grid">
        {/* Character Display */}
        <div className="card text-center">
          <h2 className="mb-20">Write this {type === 'letter' ? 'letter' : 'number'}:</h2>
          <div style={getCharacterStyle()}>
            {character}
          </div>
          <p className="dyslexia-friendly">
            Take your time and draw it carefully in the canvas below.
          </p>
        </div>

        {/* Drawing Canvas */}
        <div className="card">
          <h2 className="text-center mb-20">Your Drawing Area</h2>
          <div className="canvas-container">
            <ReactSketchCanvas
              ref={canvasRef}
              onChange={handleCanvasChange}
              strokeColor="#000000"
              strokeWidth={15}
              width={400}
              height={300}
              style={{
                border: 'none',
                borderRadius: '8px'
              }}
            />
          </div>
          
          <div className="flex" style={{ marginTop: '20px' }}>
            <button
              onClick={handleClear}
              className="btn btn-secondary"
              style={{ flex: 1, marginRight: '10px' }}
            >
              Clear Canvas
            </button>
            <button
              onClick={handleSubmit}
              className="btn btn-success"
              style={{ flex: 1, marginLeft: '10px' }}
              disabled={loading || !hasDrawn}
            >
              {loading ? 'Analyzing...' : 'Submit Drawing'}
            </button>
          </div>
          

          

        </div>
      </div>

      {/* Results */}
      {result && (
        <div className="card">
          <h2 className="text-center mb-20">Your Results</h2>
          
          {/* Main Accuracy Display */}
          <div className="accuracy-display">
            <div className="accuracy-percentage">
              {result.accuracy}%
            </div>
            <div 
              className="feedback-message"
              style={{ color: getFeedbackColor(result.feedback) }}
            >
              {result.message}
            </div>
          </div>
          
          {/* Detailed Model Results */}
          {result.modelDetails && (
            <div className="model-details" style={{ 
              background: '#f8f9fa', 
              padding: '20px', 
              borderRadius: '8px', 
              marginTop: '20px' 
            }}>
              <h3 className="text-center mb-15">🤖 Model Analysis Details</h3>
              
              <div className="grid" style={{ gap: '15px' }}>
                {/* Expected vs Predicted */}
                <div className="card" style={{ background: 'white' }}>
                  <h4>📝 Character Recognition</h4>
                  <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
                    <div className="text-center">
                      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2c3e50' }}>Expected</div>
                      <div style={{ 
                        fontSize: '48px', 
                        fontWeight: 'bold', 
                        color: '#27ae60',
                        border: '3px solid #27ae60',
                        borderRadius: '8px',
                        padding: '10px',
                        margin: '10px'
                      }}>
                        {result.modelDetails.expected_character}
                      </div>
                    </div>
                    <div style={{ fontSize: '24px', color: '#7f8c8d' }}>→</div>
                    <div className="text-center">
                      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2c3e50' }}>Predicted</div>
                      <div style={{ 
                        fontSize: '48px', 
                        fontWeight: 'bold', 
                        color: result.modelDetails.is_correct ? '#27ae60' : '#e74c3c',
                        border: `3px solid ${result.modelDetails.is_correct ? '#27ae60' : '#e74c3c'}`,
                        borderRadius: '8px',
                        padding: '10px',
                        margin: '10px'
                      }}>
                        {result.modelDetails.predicted_character}
                      </div>
                    </div>
                  </div>
                  <div className="text-center mt-10">
                    <span style={{ 
                      padding: '5px 15px', 
                      borderRadius: '20px', 
                      color: 'white',
                      backgroundColor: result.modelDetails.is_correct ? '#27ae60' : '#e74c3c',
                      fontSize: '14px',
                      fontWeight: 'bold'
                    }}>
                      {result.modelDetails.is_correct ? '✅ Correct!' : '❌ Incorrect'}
                    </span>
                  </div>
                </div>
                
                {/* Confidence Score */}
                <div className="card" style={{ background: 'white' }}>
                  <h4>🎯 Model Confidence</h4>
                  <div className="text-center">
                    <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#3498db' }}>
                      {result.modelDetails.confidence.toFixed(1)}%
                    </div>
                    <div style={{ 
                      background: '#ecf0f1', 
                      height: '20px', 
                      borderRadius: '10px', 
                      margin: '10px 0',
                      overflow: 'hidden'
                    }}>
                      <div style={{ 
                        background: '#3498db', 
                        height: '100%', 
                        width: `${result.modelDetails.confidence}%`,
                        borderRadius: '10px'
                      }}></div>
                    </div>
                    <p style={{ fontSize: '14px', color: '#7f8c8d' }}>
                      How confident the model is in its prediction
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Accuracy Calculation */}
              <div className="card" style={{ background: 'white', marginTop: '15px' }}>
                <h4>📊 Accuracy Calculation</h4>
                <div style={{ fontSize: '14px', lineHeight: '1.6' }}>
                  <p><strong>Final Accuracy:</strong> {result.accuracy}%</p>
                  <p><strong>Calculation Method:</strong> 
                    {result.modelDetails.is_correct 
                      ? ` Correct prediction with ${result.modelDetails.confidence.toFixed(1)}% confidence` 
                      : ` Incorrect prediction - reduced accuracy based on confidence`
                    }
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {/* Encouragement Message */}
          <div className="text-center mt-20">
            <p className="dyslexia-friendly">
              {result.accuracy >= 90 
                ? "🎉 Excellent work! You're doing great!" 
                : result.accuracy >= 70 
                ? "👍 Good job! Keep practicing to improve further." 
                : "💪 Keep practicing! You'll get better with time."
              }
            </p>
          </div>
        </div>
      )}
      


      {/* Navigation */}
      <div className="text-center mt-20">
        <div className="flex" style={{ justifyContent: 'center', gap: '20px' }}>
          <Link 
            to={`/practice/${type === 'letter' ? 'letters' : 'numbers'}`} 
            className="btn btn-secondary"
          >
            ← Back to {type === 'letter' ? 'Letters' : 'Numbers'}
          </Link>
          <Link to="/dashboard" className="btn">
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PracticeSession; 