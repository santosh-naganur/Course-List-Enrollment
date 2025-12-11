const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory database
let courses = [
  { id: 1, title: 'React Fundamentals', description: 'Learn the basics of React', instructor: 'John Doe', duration: '4 weeks' },
  { id: 2, title: 'Node.js Masterclass', description: 'Advanced Node.js concepts', instructor: 'Jane Smith', duration: '6 weeks' },
  { id: 3, title: 'Full Stack Development', description: 'Build complete web applications', instructor: 'Mike Johnson', duration: '8 weeks' },
  { id: 4, title: 'JavaScript ES6+', description: 'Modern JavaScript features', instructor: 'Sarah Williams', duration: '5 weeks' },
  { id: 5, title: 'Web Design & CSS', description: 'Create beautiful web interfaces', instructor: 'Emma Brown', duration: '4 weeks' }
];

let enrollments = {};

// Initialize enrollments object
courses.forEach(course => {
  enrollments[course.id] = [];
});

// GET /courses - List all courses
app.get('/courses', (req, res) => {
  try {
    const coursesWithEnrollmentCount = courses.map(course => ({
      ...course,
      enrolledCount: enrollments[course.id]?.length || 0
    }));
    res.json({ success: true, data: coursesWithEnrollmentCount });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /courses/:courseId - Get single course details
app.get('/courses/:courseId', (req, res) => {
  try {
    const courseId = parseInt(req.params.courseId);
    const course = courses.find(c => c.id === courseId);
    
    if (!course) {
      return res.status(404).json({ success: false, error: 'Course not found' });
    }
    
    res.json({ success: true, data: { ...course, enrolledCount: enrollments[courseId]?.length || 0 } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /courses/:courseId/enroll - Enroll user in course
app.post('/courses/:courseId/enroll', (req, res) => {
  try {
    const courseId = parseInt(req.params.courseId);
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ success: false, error: 'userId is required' });
    }

    const course = courses.find(c => c.id === courseId);
    if (!course) {
      return res.status(404).json({ success: false, error: 'Course not found' });
    }

    // Check if already enrolled
    if (enrollments[courseId].includes(userId)) {
      return res.status(400).json({ success: false, error: 'Already enrolled in this course' });
    }

    // Add enrollment
    enrollments[courseId].push(userId);
    res.status(201).json({ 
      success: true, 
      message: 'Successfully enrolled in course',
      data: { courseId, userId, enrolledCount: enrollments[courseId].length }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /courses/:courseId/check-enrollment - Check if user is enrolled
app.post('/courses/:courseId/check-enrollment', (req, res) => {
  try {
    const courseId = parseInt(req.params.courseId);
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ success: false, error: 'userId is required' });
    }

    const isEnrolled = enrollments[courseId]?.includes(userId) || false;
    res.json({ success: true, data: { courseId, userId, isEnrolled } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Backend server running on http://localhost:${PORT}`);
});
