#!/usr/bin/env python3
"""
Test script to verify EMNIST model integration
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from predict import load_model, predict_character
import numpy as np
from PIL import Image

def test_model():
    """Test the model with a simple image"""
    print("🧪 Testing EMNIST Model Integration...")
    
    # Load model
    model_path = "emnist_model.h5"
    print(f"📁 Loading model from: {model_path}")
    
    model = load_model(model_path)
    if model is None:
        print("❌ Failed to load model!")
        return False
    
    print("✅ Model loaded successfully!")
    
    # Create a simple test image (letter 'A')
    print("🎨 Creating test image...")
    test_image = Image.new('L', (28, 28), color=255)  # White background
    
    # Draw a simple 'A' shape
    from PIL import ImageDraw
    draw = ImageDraw.Draw(test_image)
    
    # Draw a simple triangle shape for 'A'
    draw.polygon([(14, 5), (8, 23), (20, 23)], fill=0)  # Black triangle
    draw.rectangle([(12, 15), (16, 23)], fill=255)  # White bar in middle
    
    # Convert to base64 for testing
    import base64
    import io
    
    buffer = io.BytesIO()
    test_image.save(buffer, format='PNG')
    img_str = base64.b64encode(buffer.getvalue()).decode()
    
    print("📊 Testing prediction...")
    
    # Test prediction
    result = predict_character(model, img_str, 'A')
    
    if result:
        print("✅ Prediction successful!")
        print(f"📝 Expected: {result['expected_character']}")
        print(f"🤖 Predicted: {result['predicted_character']}")
        print(f"🎯 Confidence: {result['confidence']:.2f}%")
        print(f"📊 Accuracy: {result['accuracy']:.1f}%")
        print(f"✅ Correct: {result['is_correct']}")
        return True
    else:
        print("❌ Prediction failed!")
        return False

if __name__ == "__main__":
    success = test_model()
    if success:
        print("\n🎉 Model integration test PASSED!")
        print("Your model is ready to use in the web app!")
    else:
        print("\n❌ Model integration test FAILED!")
        print("Please check your model file and dependencies.") 