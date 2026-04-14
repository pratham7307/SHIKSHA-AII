import React from 'react';
import { motion } from 'motion/react';
import { Timer, ClipboardCheck, ChevronRight, Star, BookOpen, Search } from 'lucide-react';
import { MOCK_COURSES } from '../mockData';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function Tests() {
  const enrolledCourses = MOCK_COURSES.filter(c => c.enrolled);
  const otherCourses = MOCK_COURSES.filter(c => !c.enrolled);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Assessments</h1>
          <p className="mt-2 text-lg text-gray-600">Test your knowledge and earn Shiksha XP with weekly assessments.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search assessments..."
            className="h-12 w-full rounded-2xl border border-gray-200 bg-white pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none md:w-80 shadow-sm"
          />
        </div>
      </div>

      <div className="space-y-12">
        {/* Enrolled Courses Tests */}
        <section>
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <Star className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Your Active Courses</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {enrolledCourses.map((course) => (
              <motion.div
                key={course.id}
                whileHover={{ y: -5 }}
                className="group overflow-hidden rounded-3xl bg-white shadow-sm border border-gray-100 transition-all hover:shadow-xl"
              >
                <div className="p-8">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                      {course.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs font-bold text-orange-500">
                      <Timer className="h-4 w-4" /> 15 Mins
                    </div>
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {course.title}
                  </h3>
                  <p className="mb-6 text-sm text-gray-500 line-clamp-2">
                    Weekly assessment covering the latest modules in {course.title}.
                  </p>
                  <div className="flex items-center justify-between border-t pt-6">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Reward</span>
                      <span className="text-sm font-bold text-blue-600">+500 XP</span>
                    </div>
                    <Link
                      to={`/test/${course.id}`}
                      className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700"
                    >
                      Start Test <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Other Courses Tests */}
        <section>
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
              <BookOpen className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Explore More Assessments</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherCourses.map((course) => (
              <div
                key={course.id}
                className="group overflow-hidden rounded-3xl bg-white shadow-sm border border-gray-100 opacity-75 hover:opacity-100 transition-all"
              >
                <div className="p-8">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="rounded-full bg-gray-50 px-3 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      {course.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs font-bold text-gray-400">
                      <Timer className="h-4 w-4" /> 20 Mins
                    </div>
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-gray-900">
                    {course.title}
                  </h3>
                  <p className="mb-6 text-sm text-gray-500 line-clamp-2">
                    Challenge yourself with this comprehensive test on {course.category}.
                  </p>
                  <div className="flex items-center justify-between border-t pt-6">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</span>
                      <span className="text-sm font-bold text-gray-400 italic">Not Enrolled</span>
                    </div>
                    <Link
                      to={`/course/${course.id}`}
                      className="flex items-center gap-2 rounded-xl border border-gray-200 px-6 py-2.5 text-sm font-bold text-gray-600 transition-all hover:bg-gray-50"
                    >
                      View Course
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Quick Stats */}
      <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Tests Completed', value: '12', icon: ClipboardCheck, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Average Score', value: '84%', icon: Star, color: 'text-yellow-600', bg: 'bg-yellow-50' },
          { label: 'Total XP Earned', value: '6,000', icon: Star, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Rank', value: '#42', icon: Star, color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map((stat, i) => (
          <div key={i} className="flex items-center gap-4 rounded-3xl bg-white p-6 shadow-sm border border-gray-100">
            <div className={cn("flex h-12 w-12 items-center justify-center rounded-2xl", stat.bg, stat.color)}>
              <stat.icon className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
