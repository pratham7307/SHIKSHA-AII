import React from 'react';
import { motion } from 'motion/react';
import { Search, ArrowRight, Play, Star, TrendingUp, BookOpen, Users, Award, BarChart2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MOCK_COURSES } from '../mockData';

export default function Home() {
  return (
    <div className="flex flex-col gap-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 to-indigo-900 py-24 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur-sm"
            >
              <Star className="h-4 w-4 text-yellow-400" />
              <span>AI-Powered Learning for the Future</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-6 text-5xl font-extrabold tracking-tight md:text-7xl"
            >
              Learn Smart with <span className="text-blue-400">Shiksha AI</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-10 max-w-2xl text-lg text-blue-100 md:text-xl"
            >
              Personalized learning paths, interactive content, and real-time AI doubt resolution.
              Inspired by DIKSHA, built for the modern student.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="relative w-full max-w-2xl"
            >
              <Search className="absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="What do you want to learn today? (e.g. Algebra, Physics Laws)"
                className="h-16 w-full rounded-2xl border-none bg-white pl-14 pr-6 text-lg text-gray-900 shadow-2xl focus:ring-4 focus:ring-blue-400/50"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl bg-blue-600 px-6 py-2.5 font-bold text-white transition-all hover:bg-blue-700">
                Search
              </button>
            </motion.div>

            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <Link to="/courses" className="flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-blue-900 transition-all hover:bg-blue-50">
                Explore Courses <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/about" className="flex items-center gap-2 rounded-xl bg-blue-800/50 px-8 py-4 font-bold text-white backdrop-blur-sm transition-all hover:bg-blue-800/70">
                How it Works
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl"></div>
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"></div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
          {[
            { label: 'Courses', value: '500+', icon: BookOpen, color: 'text-blue-600' },
            { label: 'Students', value: '100k+', icon: Users, color: 'text-indigo-600' },
            { label: 'AI Resolutions', value: '1M+', icon: TrendingUp, color: 'text-green-600' },
            { label: 'Certificates', value: '50k+', icon: Award, color: 'text-yellow-600' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-sm border border-gray-100"
            >
              <stat.icon className={`mb-3 h-8 w-8 ${stat.color}`} />
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Popular Categories</h2>
            <p className="mt-2 text-gray-600">Explore subjects by your interest</p>
          </div>
          <Link to="/courses" className="text-sm font-bold text-blue-600 hover:underline">View All</Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {[
            { name: 'Mathematics', icon: 'Σ', color: 'bg-blue-100 text-blue-700' },
            { name: 'Physics', icon: '⚛', color: 'bg-indigo-100 text-indigo-700' },
            { name: 'Biology', icon: '🧬', color: 'bg-green-100 text-green-700' },
            { name: 'History', icon: '🏛', color: 'bg-amber-100 text-amber-700' },
            { name: 'Geography', icon: '🌍', color: 'bg-cyan-100 text-cyan-700' },
            { name: 'Literature', icon: '📚', color: 'bg-rose-100 text-rose-700' },
          ].map((cat, i) => (
            <motion.button
              key={i}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center gap-3 rounded-2xl bg-white p-6 shadow-sm transition-all hover:shadow-md border border-gray-100"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl font-bold ${cat.color}`}>
                {cat.icon}
              </div>
              <span className="text-sm font-bold text-gray-700">{cat.name}</span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="container mx-auto px-4">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Featured Courses</h2>
            <p className="mt-2 text-gray-600">Handpicked for your learning journey</p>
          </div>
          <Link to="/courses" className="text-sm font-bold text-blue-600 hover:underline">View All</Link>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {MOCK_COURSES.slice(0, 3).map((course) => (
            <motion.div
              key={course.id}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-3xl bg-white shadow-sm transition-all hover:shadow-xl border border-gray-100"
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
              </div>
              <div className="p-6">
                <div className="mb-2 flex items-center gap-2 text-xs font-medium text-gray-500">
                  <span>{course.class}</span>
                  <span>•</span>
                  <span>{course.difficulty}</span>
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-900 line-clamp-1">{course.title}</h3>
                <p className="mb-6 text-sm text-gray-600 line-clamp-2">{course.description}</p>
                <div className="flex items-center justify-between">
                  <Link
                    to={`/course/${course.id}`}
                    className="flex items-center gap-2 text-sm font-bold text-blue-600"
                  >
                    View Details <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button className="rounded-full bg-blue-50 p-2 text-blue-600 transition-colors hover:bg-blue-100">
                    <Play className="h-4 w-4 fill-current" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AI Features Highlight */}
      <section className="bg-gray-900 py-24 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 items-center gap-16 md:grid-cols-2">
            <div>
              <h2 className="mb-6 text-4xl font-bold leading-tight">
                AI That Understands <br />
                <span className="text-blue-400">How You Learn</span>
              </h2>
              <div className="space-y-8">
                {[
                  {
                    title: 'Personalized Paths',
                    desc: 'Our AI analyzes your performance and suggests content that fills your knowledge gaps.',
                    icon: TrendingUp
                  },
                  {
                    title: 'Instant Doubt Resolution',
                    desc: 'Stuck on a problem? Ask our AI tutor and get step-by-step explanations instantly.',
                    icon: HelpCircle
                  },
                  {
                    title: 'Performance Analytics',
                    desc: 'Deep insights into your strengths and weaknesses with actionable feedback.',
                    icon: BarChart2
                  }
                ].map((feature, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="mb-1 text-xl font-bold">{feature.title}</h3>
                      <p className="text-gray-400">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-600 p-8 shadow-2xl">
                <div className="h-full w-full rounded-2xl bg-gray-900/50 backdrop-blur-xl border border-white/10 p-6">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-blue-500"></div>
                      <div>
                        <div className="h-3 w-24 rounded-full bg-white/20"></div>
                        <div className="mt-2 h-2 w-16 rounded-full bg-white/10"></div>
                      </div>
                    </div>
                    <div className="h-8 w-8 rounded-lg bg-white/10"></div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-4 w-full rounded-full bg-white/5"></div>
                    <div className="h-4 w-3/4 rounded-full bg-white/5"></div>
                    <div className="h-32 w-full rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center">
                      <BarChart2 className="h-12 w-12 text-blue-400 opacity-50" />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="h-12 rounded-xl bg-white/5"></div>
                      <div className="h-12 rounded-xl bg-white/5"></div>
                      <div className="h-12 rounded-xl bg-white/5"></div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating Badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -right-8 top-1/4 rounded-2xl bg-white p-4 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-100 text-yellow-600">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase">New Achievement</div>
                    <div className="text-sm font-bold text-gray-900">Fast Learner</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4">
        <div className="rounded-3xl bg-blue-600 p-12 text-center text-white shadow-2xl shadow-blue-500/20">
          <h2 className="mb-6 text-4xl font-bold">Ready to Start Your Learning Journey?</h2>
          <p className="mx-auto mb-10 max-w-xl text-lg text-blue-100">
            Join thousands of students who are already learning smarter with Shiksha AI.
            It's free, personalized, and built for you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/login" className="rounded-xl bg-white px-10 py-4 font-bold text-blue-600 transition-all hover:bg-blue-50">
              Get Started for Free
            </Link>
            <Link to="/courses" className="rounded-xl bg-blue-700 px-10 py-4 font-bold text-white transition-all hover:bg-blue-800">
              Explore Courses
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function HelpCircle(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </svg>
  );
}
