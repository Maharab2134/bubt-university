import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { Course } from '@shared/schema';

interface CourseCardProps {
  course: Course;
  delay: number;
}

function CourseCard({ course, delay }: CourseCardProps) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'engineering':
        return 'bg-university-blue';
      case 'business':
        return 'bg-university-green';
      case 'science':
        return 'bg-purple-500';
      case 'arts':
        return 'bg-pink-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div 
      className="course-card bg-white rounded-xl p-6 hover-lift" 
      data-aos="fade-up" 
      data-aos-delay={delay}
    >
      <img 
        src={course.image} 
        alt={course.title}
        className="w-full h-48 object-cover rounded-lg mb-4" 
      />
      <div className="flex items-center justify-between mb-3">
        <span className={`${getCategoryColor(course.category)} text-white px-3 py-1 rounded-full text-sm font-medium capitalize`}>
          {course.category}
        </span>
        <span className="text-gray-500 text-sm">{course.duration}</span>
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
      <p className="text-gray-600 mb-4">{course.description}</p>
      <div className="flex items-center justify-between">
        <span className="university-blue font-bold text-lg">${course.price.toLocaleString()}/year</span>
        <button className="university-blue hover:text-blue-700 font-medium">
          Learn More <i className="fas fa-arrow-right ml-1"></i>
        </button>
      </div>
    </div>
  );
}

export default function CoursesSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);

  const { data: courses = [], isLoading } = useQuery<Course[]>({
    queryKey: ['/api/courses'],
  });

  useEffect(() => {
    if (courses.length > 0) {
      if (activeFilter === 'all') {
        setFilteredCourses(courses);
      } else {
        setFilteredCourses(courses.filter(course => course.category === activeFilter));
      }
    }
  }, [courses, activeFilter]);

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
  };

  if (isLoading) {
    return (
      <section id="courses" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-university-blue mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading courses...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="courses" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="university-blue font-semibold text-lg">Our Programs</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-6">Explore Our Courses</h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Discover a wide range of undergraduate and graduate programs designed to meet the demands of today's dynamic world.
          </p>
        </div>
        
        {/* Course Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12" data-aos="fade-up" data-aos-delay="200">
          <button 
            className={`filter-btn px-6 py-2 rounded-full font-medium transition-colors ${
              activeFilter === 'all' 
                ? 'bg-university-blue text-white' 
                : 'bg-white text-gray-700 hover:bg-university-blue hover:text-white'
            }`}
            onClick={() => handleFilterChange('all')}
          >
            All Courses
          </button>
          <button 
            className={`filter-btn px-6 py-2 rounded-full font-medium transition-colors ${
              activeFilter === 'engineering' 
                ? 'bg-university-blue text-white' 
                : 'bg-white text-gray-700 hover:bg-university-blue hover:text-white'
            }`}
            onClick={() => handleFilterChange('engineering')}
          >
            Engineering
          </button>
          <button 
            className={`filter-btn px-6 py-2 rounded-full font-medium transition-colors ${
              activeFilter === 'business' 
                ? 'bg-university-blue text-white' 
                : 'bg-white text-gray-700 hover:bg-university-blue hover:text-white'
            }`}
            onClick={() => handleFilterChange('business')}
          >
            Business
          </button>
          <button 
            className={`filter-btn px-6 py-2 rounded-full font-medium transition-colors ${
              activeFilter === 'science' 
                ? 'bg-university-blue text-white' 
                : 'bg-white text-gray-700 hover:bg-university-blue hover:text-white'
            }`}
            onClick={() => handleFilterChange('science')}
          >
            Science
          </button>
          <button 
            className={`filter-btn px-6 py-2 rounded-full font-medium transition-colors ${
              activeFilter === 'arts' 
                ? 'bg-university-blue text-white' 
                : 'bg-white text-gray-700 hover:bg-university-blue hover:text-white'
            }`}
            onClick={() => handleFilterChange('arts')}
          >
            Arts
          </button>
        </div>
        
        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course, index) => (
            <CourseCard 
              key={course.id} 
              course={course} 
              delay={(index % 3) * 100 + 100} 
            />
          ))}
        </div>

        {filteredCourses.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No courses found for the selected category.</p>
          </div>
        )}
      </div>
    </section>
  );
}
