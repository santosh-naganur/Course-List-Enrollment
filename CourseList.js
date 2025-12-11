import React from 'react';
import CourseCard from './CourseCard';
import './CourseList.css';

function CourseList({ courses, onEnroll }) {
  return (
    <div className="course-list">
      <h2 className="courses-title">Available Courses</h2>
      <div className="courses-grid">
        {courses.length === 0 ? (
          <p className="no-courses">No courses available</p>
        ) : (
          courses.map(course => (
            <CourseCard 
              key={course.id} 
              course={course} 
              onEnroll={onEnroll}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default CourseList;
