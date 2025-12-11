# Course List & Enrollment System

# 🚀 Course List & Enrollment System - MERN Stack
A full-stack web application for course listing and student enrollment.

## 🎯 Features


## 🛠️ Tech Stack

### Backend

### Frontend

## 📁 Project Structure

```
├── backend/
│   ├── package.json
│   └── server.js
├── index.html (Frontend - Standalone HTML/JS)
├── frontend-server.js (Simple Express server to serve HTML)
├── README.md
└── setup.bat / setup.sh
```

## 🚀 Installation & Setup

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Done! 
The frontend is pure JavaScript - no npm install needed!

## 🎬 Running the Application

### Option A: Run Both Servers (Recommended)

**Terminal 1 - Start Backend API:**
```bash
cd backend
npm start
```
Backend runs on `http://localhost:5000`

**Terminal 2 - Start Frontend Server:**
```bash
node frontend-server.js
```
Frontend runs on `http://localhost:3000`

Then open your browser to: **http://localhost:3000**

### Option B: Open HTML Directly

Simply open `index.html` in your browser (double-click it). 
This works but may have CORS issues depending on your browser.

## 📚 API Endpoints

### GET /courses
Fetch all available courses
```bash
curl http://localhost:5000/courses
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "React Fundamentals",
      "description": "Learn the basics of React",
      "instructor": "John Doe",
      "duration": "4 weeks",
      "enrolledCount": 5
    }
  ]
}
```

### POST /courses/:courseId/enroll
Enroll a user in a course
```bash
curl -X POST http://localhost:5000/courses/1/enroll \
  -H "Content-Type: application/json" \
  -d '{"userId": "user123"}'
```

**Response:**
```json
{
  "success": true,
  "message": "Successfully enrolled in course",
  "data": {
    "courseId": 1,
    "userId": "user123",
    "enrolledCount": 6
  }
}
```

### POST /courses/:courseId/check-enrollment
Check if user is enrolled in a course
```bash
curl -X POST http://localhost:5000/courses/1/check-enrollment \
  -H "Content-Type: application/json" \
  -d '{"userId": "user123"}'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "courseId": 1,
    "userId": "user123",
    "isEnrolled": true
  }
}
```

## 🎓 Sample Courses

The backend comes pre-populated with 5 sample courses:

1. **React Fundamentals** - Learn the basics of React (4 weeks)
2. **Node.js Masterclass** - Advanced Node.js concepts (6 weeks)
3. **Full Stack Development** - Build complete web applications (8 weeks)
4. **JavaScript ES6+** - Modern JavaScript features (5 weeks)
5. **Web Design & CSS** - Create beautiful web interfaces (4 weeks)

## 🎨 Features Implemented

### Backend

### Frontend (index.html)

## � Code Overview

### Frontend (index.html)
The frontend is a single HTML file with embedded CSS and JavaScript:

### Backend (backend/server.js)
Express API with in-memory database:

## 📱 Responsive Design

The application is fully responsive and works on:

## 🐛 Troubleshooting

### Backend not starting?
```bash
cd backend
node --version  # Make sure Node.js is installed
npm install     # Install dependencies
npm start       # Start server
```

### Frontend server not starting?
```bash
node frontend-server.js
```

### Port already in use?

### CORS errors?
Make sure both servers are running:

## 📝 License

This project is open source and available under the MIT License.

## ✨ Why Pure JavaScript?


## 📝 License

This project is open source and available under the MIT License.

## 👤 Author

Created as a full-stack web development example demonstrating:
