const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Setting up Dyslexia Writing Practice Web App...\n');

// Check if .env file exists
if (!fs.existsSync('.env')) {
  console.log('📝 Creating .env file...');
  fs.copyFileSync('config.env', '.env');
  console.log('✅ .env file created successfully!\n');
} else {
  console.log('✅ .env file already exists\n');
}

// Install backend dependencies
console.log('📦 Installing backend dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Backend dependencies installed successfully!\n');
} catch (error) {
  console.error('❌ Error installing backend dependencies:', error.message);
  process.exit(1);
}

// Install frontend dependencies
console.log('📦 Installing frontend dependencies...');
try {
  execSync('npm run install-client', { stdio: 'inherit' });
  console.log('✅ Frontend dependencies installed successfully!\n');
} catch (error) {
  console.error('❌ Error installing frontend dependencies:', error.message);
  process.exit(1);
}

console.log('🎉 Setup completed successfully!');
console.log('\n📋 Next steps:');
console.log('1. Make sure MongoDB is running on your system');
console.log('2. Start the development server: npm run dev');
console.log('3. Open http://localhost:3000 in your browser');
console.log('\n📚 For more information, check the README.md file'); 