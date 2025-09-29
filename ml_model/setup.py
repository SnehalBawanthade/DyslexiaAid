#!/usr/bin/env python3
"""
Setup script for ML model dependencies
"""

import subprocess
import sys
import os

def install_requirements():
    """Install required Python packages"""
    print("Installing Python dependencies for ML model...")
    
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
        print("✅ Python dependencies installed successfully!")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ Error installing dependencies: {e}")
        return False

def check_python_version():
    """Check if Python version is compatible"""
    if sys.version_info < (3, 8):
        print("❌ Python 3.8 or higher is required")
        return False
    print(f"✅ Python {sys.version_info.major}.{sys.version_info.minor} detected")
    return True

def main():
    """Main setup function"""
    print("🚀 Setting up ML model environment...\n")
    
    if not check_python_version():
        sys.exit(1)
    
    if not install_requirements():
        sys.exit(1)
    
    print("\n🎉 ML model setup completed!")
    print("\n📋 Next steps:")
    print("1. Place your .h5 model file in the ml_model/ directory")
    print("2. Rename it to 'emnist_model.h5'")
    print("3. Restart your Node.js server")
    print("\n📚 Your model will now be used for character recognition!")

if __name__ == "__main__":
    main() 