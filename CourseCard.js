import React from 'react';
import './CourseCard.css';

function CourseCard({ course, onEnroll }) {
  const handleEnrollClick = () => {
    if (course.isEnrolled) {
      alert('You are already enrolled in this course!');
      return;
    }
    onEnroll(course.id);
  };

  return (
    <div className="course-card">
      <div className="course-header">
        <h3 className="course-title">{course.title}</h3>
        <span className="enrollment-badge">{course.enrolledCount} enrolled</span>
      </div>
      
      <p className="course-description">{course.description}</p>
      
      <div className="course-details">
        <div className="detail-item">
          <span className="detail-label">👨‍🏫 Instructor:</span>
          <span className="detail-value">{course.instructor}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">⏱️ Duration:</span>
          <span className="detail-value">{course.duration}</span>
        </div>
      </div>

      <button 
        className={`enroll-button ${course.isEnrolled ? 'enrolled' : ''}`}
        onClick={handleEnrollClick}
        disabled={course.isEnrolled}
      >
        {course.isEnrolled ? '✓ Enrolled' : 'Enroll Now'}
      </button>
    </div>
  );
}

export default CourseCard;
