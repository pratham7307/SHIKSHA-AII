import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, ArrowRight, Play, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MOCK_COURSES } from '../mockData';
import { cn } from '../lib/utils';

export default function Courses() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedClass, setSelectedClass] = useState('All');

  const categories = ['All', 'Mathematics', 'Science', 'Social Science', 'Literature', 'Geography'];
  const classes = ['All', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'];

  const filteredCourses = MOCK_COURSES.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesClass = selectedClass === 'All' || course.class === selectedClass;
    return matchesSearch && matchesCategory && matchesClass;
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900">Explore Courses</h1>
          <p className="mt-2 text-gray-600">Find the perfect course to advance your learning</p>
        </div>

        <div className="flex w-full flex-col gap-4 md:w-auto md:flex-row">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none md:w-80"
            />
          </div>
          <button className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50">
            <Filter className="h-4 w-4" />
            Filters
          </button>
        </div>
      </div>

      <div className="mb-12 flex flex-wrap gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              "rounded-full px-6 py-2 text-sm font-bold transition-all",
              selectedCategory === cat
                ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-100"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredCourses.map((course) => (
          <motion.div
            key={course.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -8 }}
            className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition-all hover:shadow-xl border border-gray-100"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-blue-600 backdrop-blur-sm">
                {course.category}
              </div>
              {course.enrolled && (
                <div className="absolute right-4 top-4 rounded-full bg-green-500 px-3 py-1 text-xs font-bold text-white shadow-lg">
                  Enrolled
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="mb-2 flex items-center gap-2 text-xs font-medium text-gray-500">
                <span>{course.class}</span>
                <span>•</span>
                <span>{course.difficulty}</span>
              </div>
              <h3 className="mb-3 text-xl font-bold text-gray-900 line-clamp-1">{course.title}</h3>
              <p className="mb-6 text-sm text-gray-600 line-clamp-2">{course.description}</p>

              {course.enrolled && course.progress !== undefined && (
                <div className="mb-6">
                  <div className="mb-2 flex items-center justify-between text-xs font-bold">
                    <span className="text-gray-500">Progress</span>
                    <span className="text-blue-600">{course.progress}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-blue-600 transition-all duration-1000"
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              <div className="mt-auto flex items-center justify-between">
                <Link
                  to={`/course/${course.id}`}
                  className="flex items-center gap-2 text-sm font-bold text-blue-600"
                >
                  {course.enrolled ? 'Continue Learning' : 'View Details'} <ArrowRight className="h-4 w-4" />
                </Link>
                {!course.enrolled && (
                  <button className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-colors hover:bg-blue-100">
                    <Play className="h-4 w-4 fill-current" />
                  </button>
                )}
                {course.enrolled && course.progress === 100 && (
                  <CheckCircle2 className="h-6 w-6 text-green-500" />
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 text-gray-400">
            <Search className="h-10 w-10" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">No courses found</h3>
          <p className="mt-2 text-gray-600">Try adjusting your search or filters to find what you're looking for.</p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setSelectedClass('All'); }}
            className="mt-6 font-bold text-blue-600 hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
