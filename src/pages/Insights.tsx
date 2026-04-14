import React from 'react';
import { motion } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import { BarChart2, TrendingUp, Users, BookOpen, Award, Sparkles, Brain, Target } from 'lucide-react';

const LEARNING_TREND = [
  { name: 'Jan', students: 4000, progress: 2400 },
  { name: 'Feb', students: 3000, progress: 1398 },
  { name: 'Mar', students: 2000, progress: 9800 },
  { name: 'Apr', students: 2780, progress: 3908 },
  { name: 'May', students: 1890, progress: 4800 },
  { name: 'Jun', students: 2390, progress: 3800 },
  { name: 'Jul', students: 3490, progress: 4300 },
];

const SUBJECT_DISTRIBUTION = [
  { name: 'Mathematics', value: 400 },
  { name: 'Science', value: 300 },
  { name: 'Social Science', value: 300 },
  { name: 'Literature', value: 200 },
];

const COLORS = ['#2563eb', '#4f46e5', '#10b981', '#f59e0b'];

export default function Insights() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-sm font-bold text-blue-600"
        >
          <Sparkles className="h-4 w-4" />
          <span>AI-Powered Data Analytics</span>
        </motion.div>
        <h1 className="text-4xl font-extrabold text-gray-900">Platform Insights</h1>
        <p className="mt-2 text-gray-600">Real-time analytics and performance metrics of Shiksha AI</p>
      </div>

      <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Active Students', value: '124,500', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Total Courses', value: '1,240', icon: BookOpen, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Avg. Completion', value: '68%', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Certificates Issued', value: '45,200', icon: Award, color: 'text-yellow-600', bg: 'bg-yellow-50' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100"
          >
            <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${stat.bg} ${stat.color}`}>
              <stat.icon className="h-6 w-6" />
            </div>
            <div className="text-2xl font-extrabold text-gray-900">{stat.value}</div>
            <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Learning Trend Chart */}
        <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Learning Engagement Trend</h2>
            <BarChart2 className="h-5 w-5 text-gray-400" />
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={LEARNING_TREND}>
                <defs>
                  <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <YAxis hide />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="students" stroke="#2563eb" fillOpacity={1} fill="url(#colorStudents)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Subject Distribution */}
        <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Popular Subjects</h2>
            <Target className="h-5 w-5 text-gray-400" />
          </div>
          <div className="flex h-80 w-full flex-col items-center justify-center md:flex-row">
            <div className="h-full w-full md:w-1/2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={SUBJECT_DISTRIBUTION}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {SUBJECT_DISTRIBUTION.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full space-y-4 md:w-1/2">
              {SUBJECT_DISTRIBUTION.map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                    <span className="text-sm font-medium text-gray-600">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold text-gray-900">{item.value}k</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Performance Analysis */}
      <div className="mt-12 rounded-3xl bg-gray-900 p-12 text-white shadow-2xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400">
              <Brain className="h-8 w-8" />
            </div>
            <h2 className="mb-6 text-3xl font-bold leading-tight">AI-Driven Performance Optimization</h2>
            <p className="mb-8 text-lg text-gray-400">
              Our algorithms analyze millions of data points to optimize learning paths for every student.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-3xl font-bold text-blue-400">94%</div>
                <div className="text-sm text-gray-500">Accuracy in predicting weak topics</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-indigo-400">2.4x</div>
                <div className="text-sm text-gray-500">Faster learning completion rate</div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl bg-white/5 p-8 backdrop-blur-sm border border-white/10">
            <h3 className="mb-6 text-xl font-bold">Real-time System Load</h3>
            <div className="space-y-6">
              {[
                { label: 'AI Inference', value: 85 },
                { label: 'Database I/O', value: 42 },
                { label: 'Video Streaming', value: 67 },
              ].map((item, i) => (
                <div key={i}>
                  <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gray-500">
                    <span>{item.label}</span>
                    <span>{item.value}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/5">
                    <div className="h-full rounded-full bg-blue-500" style={{ width: `${item.value}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
