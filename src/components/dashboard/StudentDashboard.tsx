import React from 'react';
import { motion } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Award, BookOpen, Clock, TrendingUp, Zap, Star, ChevronRight, AlertCircle, Sparkles, Play } from 'lucide-react';
import { MOCK_COURSES } from '../../mockData';
import { Link } from 'react-router-dom';

const PROGRESS_DATA = [
  { name: 'Mon', progress: 20 },
  { name: 'Tue', progress: 35 },
  { name: 'Wed', progress: 25 },
  { name: 'Thu', progress: 45 },
  { name: 'Fri', progress: 60 },
  { name: 'Sat', progress: 55 },
  { name: 'Sun', progress: 75 },
];

export function StudentDashboard({ user }: { user: any }) {
  const enrolledCourses = MOCK_COURSES.filter(c => c.enrolled);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      {/* Left Column - Progress & Analytics */}
      <div className="lg:col-span-2 space-y-8">
        {/* Progress Chart */}
        <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Learning Progress</h2>
            <select className="rounded-lg border-none bg-gray-50 px-4 py-2 text-sm font-bold text-gray-600 focus:ring-2 focus:ring-blue-500">
              <option>This Week</option>
              <option>Last Week</option>
            </select>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={PROGRESS_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <YAxis hide />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontWeight: 'bold', color: '#2563eb' }}
                />
                <Line
                  type="monotone"
                  dataKey="progress"
                  stroke="#2563eb"
                  strokeWidth={4}
                  dot={{ r: 6, fill: '#2563eb', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Enrolled Courses */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Continue Learning</h2>
            <Link to="/courses" className="text-sm font-bold text-blue-600 hover:underline">View All</Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {enrolledCourses.map((course) => (
              <Link
                key={course.id}
                to={`/course/${course.id}`}
                className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition-all hover:shadow-xl border border-gray-100"
              >
                <div className="relative h-32 overflow-hidden">
                  <img src={course.thumbnail} alt={course.title} className="h-full w-full object-cover transition-transform group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
                      {course.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="mb-4 font-bold text-gray-900 line-clamp-1">{course.title}</h3>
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
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column - AI Insights & Streaks */}
      <div className="space-y-8">
        {/* AI Weak Topic Analysis */}
        <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-white shadow-xl shadow-blue-600/20">
          <div className="mb-6 flex items-center gap-3">
            <Sparkles className="h-6 w-6 text-blue-300" />
            <h3 className="text-xl font-bold">AI Weak Topic Analysis</h3>
          </div>
          <p className="mb-6 text-sm text-blue-100">
            Our AI has identified topics where you can improve to boost your overall score.
          </p>
          <div className="space-y-4">
            {[
              { topic: 'Geometry', score: 60, color: 'bg-red-400' },
              { topic: 'History', score: 65, color: 'bg-orange-400' },
            ].map((item, i) => (
              <div key={i} className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm border border-white/10">
                <div className="mb-2 flex items-center justify-between text-xs font-bold">
                  <span>{item.topic}</span>
                  <span className="text-blue-200">{item.score}% Mastery</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/10">
                  <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.score}%` }}></div>
                </div>
                <button className="mt-3 flex items-center gap-1 text-[10px] font-bold text-blue-300 uppercase tracking-wider hover:text-white">
                  Start Practice <ChevronRight className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Content */}
        <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100">
          <h3 className="mb-6 text-xl font-bold text-gray-900">Recommended for You</h3>
          <div className="space-y-6">
            {[
              { title: 'Advanced Algebra Quiz', type: 'Quiz', time: '15 min', icon: Zap, color: 'text-orange-500', bg: 'bg-orange-50' },
              { title: 'Cell Division Video', type: 'Video', time: '10 min', icon: Play, color: 'text-blue-500', bg: 'bg-blue-50' },
              { title: 'Weekly Physics Test', type: 'Test', time: '30 min', icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 group cursor-pointer">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${item.bg} ${item.color}`}>
                  <item.icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{item.title}</h4>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>{item.type}</span>
                    <span>•</span>
                    <span>{item.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-8 w-full rounded-xl border border-gray-100 py-3 text-sm font-bold text-gray-600 hover:bg-gray-50">
            View All Recommendations
          </button>
        </div>

        {/* Badges */}
        <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100">
          <h3 className="mb-6 text-xl font-bold text-gray-900">Achievements</h3>
          <div className="grid grid-cols-3 gap-4">
            {user?.badges && user.badges.length > 0 ? (
              user.badges.map((badge: any) => (
                <div key={badge.id} className="flex flex-col items-center gap-2 group relative">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${badge.color} shadow-sm transition-transform group-hover:scale-110`}>
                    {badge.icon}
                  </div>
                  <span className="text-[10px] font-bold text-gray-500 text-center">{badge.name}</span>
                  
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 mb-2 w-32 -translate-x-1/2 rounded-lg bg-gray-900 p-2 text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none z-10">
                    <p className="font-bold">{badge.name}</p>
                    <p className="text-gray-400 mt-1">{badge.description}</p>
                    <div className="absolute top-full left-1/2 -mt-1 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-3 py-8 text-center">
                <Award className="mx-auto h-12 w-12 text-gray-200" />
                <p className="mt-2 text-sm text-gray-400 font-medium">No badges earned yet. Keep learning!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
