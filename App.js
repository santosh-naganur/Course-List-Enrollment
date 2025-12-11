import React, { useState, useEffect } from 'react';
import CourseList from './components/CourseList';
import './App.css';

function App() {
  const [userId] = useState('user123');
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
       const response = await fetch('/courses');
       const data = await response.json();
       
       // Check enrollment status for all courses
       const coursesWithStatus = await Promise.all(
         data.data.map(async (course) => ({
           ...course,
           isEnrolled: await checkEnrollmentStatus(course.id),
         }))
       );
       
       setCourses(coursesWithStatus);
      setError(null);
    } catch (err) {
      setError('Error loading courses. Make sure the backend is running on port 5000.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
   const checkEnrollmentStatus = async (courseId) => {
     try {
       const response = await fetch(`/courses/${courseId}/check-enrollment`, {
         method: 'POST',
         headers: {
           'Content-Type': 'application/json',
         },
         body: JSON.stringify({ userId }),
       });
       
       if (!response.ok) return false;
       const data = await response.json();
       return data.data.isEnrolled;
     } catch (err) {
       console.error(err);
       return false;
     }
   };


  const handleEnroll = async (courseId) => {
    try {
      const response = await fetch(`/courses/${courseId}/enroll`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        alert(data.error || 'Failed to enroll');
        return;
      }
      
      // Update local state
      setCourses(courses.map(course => 
        course.id === courseId 
          ? { ...course, enrolledCount: course.enrolledCount + 1, isEnrolled: true }
          : course
      ));
      alert('Successfully enrolled in the course!');
    } catch (err) {
      alert('Error enrolling in course');
      console.error(err);
    }
  };


  return (
    <div className="App">
      <header className="header">
        <div className="container">
          <h1>🎓 Course Enrollment System</h1>
          <p className="user-info">Welcome, User ID: {userId}</p>
        </div>
      </header>

      <main className="main">
        <div className="container">
          {error && <div className="error-message">{error}</div>}
          {loading ? (
            <div className="loading">Loading courses...</div>
          ) : (
            <CourseList courses={courses} onEnroll={handleEnroll} />
          )}
        </div>
      </main>

      <footer className="footer">
        <p>&copy; 2025 Course Enrollment System. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
