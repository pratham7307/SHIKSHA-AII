import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Award, Clock, MessageSquare, Star, ChevronRight, User, BookOpen, AlertCircle, CheckCircle2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '../../lib/utils';

const CHILD_PROGRESS = [
  { name: 'Mon', score: 75 },
  { name: 'Tue', score: 82 },
  { name: 'Wed', score: 78 },
  { name: 'Thu', score: 85 },
  { name: 'Fri', score: 92 },
  { name: 'Sat', score: 88 },
  { name: 'Sun', score: 95 },
];

export function ParentDashboard({ user }: { user: any }) {
  return (
    <div className="space-y-8">
      {/* Child Overview */}
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-6">
          <div className="relative">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan" alt="Child" className="h-20 w-20 rounded-full border-4 border-blue-50 shadow-lg" />
            <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-green-500 text-white shadow-lg">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900">Rohan's Progress</h2>
            <p className="mt-1 text-sm text-gray-600 font-medium">Currently learning: <span className="text-blue-600">Algebra Basics</span></p>
          </div>
        </div>

        <div className="flex gap-6">
          {[
            { label: 'Weekly XP', value: '1,250', icon: Star, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Avg. Score', value: '88%', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Streak', value: '12 Days', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl mb-2", stat.bg, stat.color)}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div className="text-lg font-bold text-gray-900">{stat.value}</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Progress Chart */}
        <div className="lg:col-span-2 space-y-8">
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Weekly Performance</h2>
              <select className="rounded-lg border-none bg-gray-50 px-4 py-2 text-sm font-bold text-gray-600 focus:ring-2 focus:ring-blue-500">
                <option>Rohan</option>
                <option>Add Child</option>
              </select>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={CHILD_PROGRESS}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#2563eb"
                    strokeWidth={4}
                    dot={{ r: 6, fill: '#2563eb', strokeWidth: 2, stroke: '#fff' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Achievements */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Achievements</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {[
                { title: 'Quiz Master', date: '2h ago', icon: '🏆', color: 'bg-blue-100', desc: 'Perfect score in Algebra' },
                { title: '7 Day Streak', date: 'Yesterday', icon: '🔥', color: 'bg-orange-100', desc: 'Consistent learning' },
              ].map((badge, i) => (
                <div key={i} className="flex items-center gap-4 rounded-3xl bg-white p-6 shadow-sm border border-gray-100">
                  <div className={cn("flex h-14 w-14 items-center justify-center rounded-2xl text-2xl shadow-sm", badge.color)}>
                    {badge.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">{badge.title}</h4>
                    <p className="text-xs text-gray-500">{badge.desc}</p>
                    <span className="mt-1 block text-[10px] font-bold text-gray-400 uppercase">{badge.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Teacher Feedback */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100">
            <h3 className="mb-6 text-xl font-bold text-gray-900">Teacher Feedback</h3>
            <div className="space-y-6">
              {[
                { teacher: 'Mrs. Sharma', subject: 'Mathematics', feedback: 'Rohan is doing great in Algebra. He should focus more on Geometry next week.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sharma' },
                { teacher: 'Mr. Verma', subject: 'Science', feedback: 'Excellent participation in the doubt resolution session today.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Verma' },
              ].map((item, i) => (
                <div key={i} className="space-y-3">
                  <div className="flex items-center gap-3">
                    <img src={item.avatar} alt={item.teacher} className="h-8 w-8 rounded-full" />
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">{item.teacher}</h4>
                      <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">{item.subject}</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed italic">"{item.feedback}"</p>
                </div>
              ))}
            </div>
            <button className="mt-8 w-full rounded-xl bg-blue-600 py-3 text-sm font-bold text-white hover:bg-blue-700 transition-colors">
              Message Teachers
            </button>
          </div>

          {/* AI Parental Insights */}
          <div className="rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-700 p-8 text-white shadow-xl shadow-indigo-600/20">
            <div className="mb-6 flex items-center gap-3">
              <AlertCircle className="h-6 w-6 text-indigo-300" />
              <h3 className="text-xl font-bold">AI Parental Insights</h3>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm border border-white/10">
                <h4 className="text-xs font-bold text-indigo-200 uppercase tracking-widest mb-2">Focus Area</h4>
                <p className="text-sm leading-relaxed">Rohan spent 40% less time on Science this week. Consider encouraging him to review the "Cell Biology" module.</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm border border-white/10">
                <h4 className="text-xs font-bold text-indigo-200 uppercase tracking-widest mb-2">Strength</h4>
                <p className="text-sm leading-relaxed">His problem-solving speed in Math has improved by 15% compared to last month.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
