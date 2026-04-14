import React from 'react';
import { motion } from 'motion/react';
import { Users, BookOpen, MessageSquare, TrendingUp, PlusCircle, ChevronRight, Star, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Link } from 'react-router-dom';
import { MOCK_COURSES } from '../../mockData';
import { cn } from '../../lib/utils';

const STUDENT_ENGAGEMENT = [
  { name: 'Mon', active: 120 },
  { name: 'Tue', active: 150 },
  { name: 'Wed', active: 180 },
  { name: 'Thu', active: 140 },
  { name: 'Fri', active: 210 },
  { name: 'Sat', active: 90 },
  { name: 'Sun', active: 110 },
];

export function TeacherDashboard({ user }: { user: any }) {
  const teacherCourses = MOCK_COURSES.slice(0, 3); // Mocking teacher's courses

  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Students', value: '1,284', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Active Courses', value: '6', icon: BookOpen, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Doubts Resolved', value: '42', icon: MessageSquare, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'Avg. Rating', value: '4.8', icon: Star, color: 'text-yellow-600', bg: 'bg-yellow-50' },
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

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Engagement Chart */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Student Engagement</h2>
              <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                <div className="h-3 w-3 rounded-full bg-blue-600"></div>
                Active Students
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={STUDENT_ENGAGEMENT}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                  <YAxis hide />
                  <Tooltip
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="active" fill="#2563eb" radius={[6, 6, 0, 0]} barSize={32} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* My Courses */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">My Courses</h2>
              <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700 transition-colors">
                <PlusCircle className="h-4 w-4" /> Create New
              </button>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {teacherCourses.map((course) => (
                <div key={course.id} className="group overflow-hidden rounded-3xl bg-white shadow-sm border border-gray-100 hover:shadow-xl transition-all">
                  <div className="relative h-32 overflow-hidden">
                    <img src={course.thumbnail} alt={course.title} className="h-full w-full object-cover transition-transform group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 flex items-center gap-2">
                      <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
                        {course.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="mb-4 font-bold text-gray-900 line-clamp-1">{course.title}</h3>
                    <div className="flex items-center justify-between text-xs font-bold text-gray-500">
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" /> 428 Students
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-yellow-500" /> 4.9
                      </div>
                    </div>
                    <button className="mt-6 w-full rounded-xl border border-gray-100 py-2.5 text-xs font-bold text-blue-600 hover:bg-blue-50 transition-colors">
                      Manage Course
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Pending Doubts */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100">
            <h3 className="mb-6 text-xl font-bold text-gray-900">Pending Doubts</h3>
            <div className="space-y-6">
              {[
                { student: 'Rahul S.', question: 'How to solve quadratic equations using formula?', time: '10m ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul' },
                { student: 'Priya K.', question: 'Difference between mitosis and meiosis?', time: '25m ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya' },
                { student: 'Amit V.', question: 'When was the Battle of Panipat fought?', time: '1h ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit' },
              ].map((doubt, i) => (
                <div key={i} className="flex gap-4 group cursor-pointer">
                  <img src={doubt.avatar} alt={doubt.student} className="h-10 w-10 rounded-full" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-gray-900">{doubt.student}</h4>
                      <span className="text-[10px] text-gray-400 font-bold uppercase">{doubt.time}</span>
                    </div>
                    <p className="mt-1 text-xs text-gray-500 line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {doubt.question}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-8 w-full rounded-xl bg-gray-50 py-3 text-sm font-bold text-gray-600 hover:bg-gray-100 transition-colors">
              View All Doubts
            </button>
          </div>

          {/* Quick Actions */}
          <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-white shadow-xl shadow-blue-600/20">
            <h3 className="mb-6 text-xl font-bold">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Upload Video', icon: PlusCircle },
                { label: 'Create Quiz', icon: PlusCircle },
                { label: 'Schedule Test', icon: Clock },
                { label: 'Announce', icon: MessageSquare },
              ].map((action, i) => (
                <button key={i} className="flex flex-col items-center gap-2 rounded-2xl bg-white/10 p-4 backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-all">
                  <action.icon className="h-6 w-6 text-blue-300" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">{action.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
