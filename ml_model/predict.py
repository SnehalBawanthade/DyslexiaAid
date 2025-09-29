import sys
import json
import base64
import numpy as np
import tensorflow as tf
from PIL import Image
import io
import cv2

# EMNIST ByClass label map (62 classes) - matching your original code
LABEL_MAP = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

def load_model(model_path):
    """Load the trained EMNIST model"""
    try:
        model = tf.keras.models.load_model(model_path)
        return model
    except Exception as e:
        print(f"Error loading model: {e}")
        return None

def preprocess_image(image_data, target_size=(28, 28)):
    """Preprocess the drawn image for model prediction - matching your original code"""
    try:
        # Decode base64 image
        if image_data.startswith('data:image'):
            # Remove data URL prefix
            image_data = image_data.split(',')[1]
        
        # Decode base64 to image
        image_bytes = base64.b64decode(image_data)
        image = Image.open(io.BytesIO(image_bytes))
        
        # Convert to grayscale
        if image.mode != 'L':
            image = image.convert('L')
        
        # Preprocessing pipeline (MUST match your training)
        image = image.resize(target_size, Image.LANCZOS)
        img_array = np.array(image)
        
        # Invert to EMNIST format (white-on-black) - matching your code
        img_array = 255 - img_array
        
        # Normalize and reshape - matching your code exactly
        img_array = img_array.astype('float32') / 255.0
        img_array = img_array.reshape(1, 28, 28, 1)
        
        return img_array
        
    except Exception as e:
        print(f"Error preprocessing image: {e}")
        return None

def predict_character(model, image_data, expected_character):
    """Predict character and calculate accuracy"""
    try:
        # Preprocess the image
        processed_image = preprocess_image(image_data)
        if processed_image is None:
            return None
        
        # Make prediction - matching your original code
        prediction = model.predict(processed_image, verbose=0)[0]
        predicted_index = np.argmax(prediction)
        predicted_char = LABEL_MAP[predicted_index]
        confidence = float(prediction[predicted_index]) * 100
        
        # Calculate accuracy based on character match and confidence
        if predicted_char.lower() == expected_character.lower():
            # Correct character prediction
            accuracy = min(95 + (confidence * 0.05), 100)  # 95-100% for correct prediction
        else:
            # Incorrect character prediction
            accuracy = max(confidence * 0.3, 10)  # 10-30% for incorrect prediction
        
        return {
            'predicted_character': predicted_char,
            'expected_character': expected_character,
            'confidence': confidence,
            'accuracy': round(accuracy, 1),
            'is_correct': predicted_char.lower() == expected_character.lower()
        }
        
    except Exception as e:
        print(f"Error making prediction: {e}")
        return None

def main():
    """Main function to handle prediction requests"""
    if len(sys.argv) != 4:
        print("Usage: python predict.py <model_path> <image_data> <expected_character>")
        sys.exit(1)
    
    model_path = sys.argv[1]
    image_data = sys.argv[2]
    expected_character = sys.argv[3]
    
    # Load model
    model = load_model(model_path)
    if model is None:
        print(json.dumps({'error': 'Failed to load model'}))
        sys.exit(1)
    
    # Make prediction
    result = predict_character(model, image_data, expected_character)
    if result is None:
        print(json.dumps({'error': 'Failed to make prediction'}))
        sys.exit(1)
    
    # Return result as JSON
    print(json.dumps(result))

if __name__ == "__main__":
    main() 