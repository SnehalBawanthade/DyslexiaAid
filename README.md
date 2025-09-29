# Dyslexia Writing Practice Web App

A comprehensive MERN stack web application designed to help dyslexic individuals practice writing letters and numbers. The app provides an interactive drawing interface with real-time feedback on writing accuracy.

## Features

- **User Authentication**: Secure login and registration system
- **Letter Practice**: Practice writing uppercase (A-Z) and lowercase (a-z) letters
- **Number Practice**: Practice writing numbers (0-9)
- **Interactive Drawing Canvas**: Draw characters using a touch-friendly canvas
- **Real-time Feedback**: Get accuracy percentage and personalized feedback
- **Progress Tracking**: View practice statistics and history
- **Dyslexia-Friendly Design**: Optimized UI with appropriate fonts, spacing, and colors
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Express Validator** - Input validation

### Frontend
- **React.js** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Canvas Draw** - Drawing canvas component
- **React Toastify** - Notifications
- **CSS3** - Styling with dyslexia-friendly design

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dyslexia-webapp
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/dyslexia-app
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

5. **Start MongoDB**
   Make sure MongoDB is running on your system or use MongoDB Atlas.

## Running the Application

### Development Mode
Run both backend and frontend concurrently:
```bash
npm run dev
```

### Production Mode
1. Build the frontend:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/user` - Get user data (protected)

### Practice
- `POST /api/practice/submit` - Submit practice session (protected)
- `GET /api/practice/history` - Get practice history (protected)
- `GET /api/practice/stats` - Get practice statistics (protected)

## Model Integration

The application is designed to integrate with your trained machine learning model for character recognition. To integrate your model:

1. Replace the placeholder `calculateAccuracy` function in `routes/practice.js`
2. Implement your model's prediction logic
3. Return accuracy percentage and feedback based on your model's output

Example integration:
```javascript
function calculateAccuracy(character, drawingData) {
  // Your model integration here
  // Process drawingData and compare with expected character
  // Return accuracy percentage (0-100)
}
```

## Project Structure

```
dyslexia-webapp/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── context/        # React context
│   │   └── ...
│   └── package.json
├── models/                 # MongoDB models
├── routes/                 # API routes
├── middleware/             # Express middleware
├── server.js              # Express server
└── package.json
```

## Features for Dyslexic Users

- **High Contrast Colors**: Easy-to-read color schemes
- **Clear Typography**: Open Sans font with increased letter spacing
- **Simple Navigation**: Intuitive and consistent navigation
- **Visual Feedback**: Clear visual indicators and progress tracking
- **Touch-Friendly**: Large buttons and drawing areas
- **Error Prevention**: Form validation and helpful error messages

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.

## Future Enhancements

- Audio feedback and instructions
- Multiple writing styles and fonts
- Advanced progress analytics
- Social features and leaderboards
- Offline mode support
- Multi-language support 