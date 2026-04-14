import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Play, ChevronDown, ChevronUp, Clock, BookOpen, Award, CheckCircle2, ArrowLeft, Share2, Bookmark } from 'lucide-react';
import { MOCK_COURSES } from '../mockData';
import { cn } from '../lib/utils';

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = MOCK_COURSES.find(c => c.id === id);
  const [expandedModules, setExpandedModules] = useState<string[]>(['m1']);

  if (!course) {
    return (
      <div className="flex h-[calc(100vh-64px)] flex-col items-center justify-center">
        <h2 className="text-2xl font-bold">Course not found</h2>
        <Link to="/courses" className="mt-4 text-blue-600 hover:underline">Back to courses</Link>
      </div>
    );
  }

  const toggleModule = (moduleId: string) => {
    setExpandedModules(prev =>
      prev.includes(moduleId) ? prev.filter(id => id !== moduleId) : [...prev, moduleId]
    );
  };

  const handleEnroll = () => {
    // Mock enrollment
    navigate(`/learning/${course.id}/l1`);
  };

  return (
    <div className="bg-gray-50 pb-20">
      {/* Header / Hero */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <button
            onClick={() => navigate(-1)}
            className="mb-6 flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-blue-600"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="mb-4 flex items-center gap-3">
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-600 uppercase tracking-wider">
                  {course.category}
                </span>
                <span className="text-sm font-medium text-gray-500">{course.class}</span>
              </div>
              <h1 className="mb-6 text-4xl font-extrabold text-gray-900 md:text-5xl">{course.title}</h1>
              <p className="mb-8 text-lg text-gray-600 leading-relaxed">{course.description}</p>

              <div className="flex flex-wrap items-center gap-8 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-blue-600" />
                  <span className="font-bold text-gray-900">12 Hours</span> total content
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-blue-600" />
                  <span className="font-bold text-gray-900">24 Lessons</span> in 6 modules
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-blue-600" />
                  <span className="font-bold text-gray-900">Certificate</span> upon completion
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 overflow-hidden rounded-3xl bg-white shadow-2xl shadow-gray-200/50 border border-gray-100">
                <div className="relative aspect-video">
                  <img src={course.thumbnail} alt={course.title} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <button className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-blue-600 shadow-xl transition-transform hover:scale-110">
                      <Play className="h-8 w-8 fill-current" />
                    </button>
                  </div>
                </div>
                <div className="p-8">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-3xl font-extrabold text-gray-900">Free</span>
                    <div className="flex gap-2">
                      <button className="rounded-full border p-2 text-gray-400 hover:bg-gray-50 hover:text-blue-600">
                        <Share2 className="h-5 w-5" />
                      </button>
                      <button className="rounded-full border p-2 text-gray-400 hover:bg-gray-50 hover:text-blue-600">
                        <Bookmark className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={handleEnroll}
                    className="w-full rounded-2xl bg-blue-600 py-4 font-bold text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700 active:scale-95"
                  >
                    {course.enrolled ? 'Continue Learning' : 'Enroll Now'}
                  </button>

                  <p className="mt-4 text-center text-xs text-gray-500">
                    Full lifetime access • AI Doubt Support included
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="mb-8 text-2xl font-bold text-gray-900">Course Content</h2>
            <div className="space-y-4">
              {course.modules.length > 0 ? course.modules.map((module) => (
                <div key={module.id} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                  <button
                    onClick={() => toggleModule(module.id)}
                    className="flex w-full items-center justify-between p-6 text-left hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 font-bold">
                        {module.id.replace('m', '')}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{module.title}</h3>
                        <p className="text-xs text-gray-500">{module.lessons.length} Lessons • 45 mins</p>
                      </div>
                    </div>
                    {expandedModules.includes(module.id) ? <ChevronUp className="h-5 w-5 text-gray-400" /> : <ChevronDown className="h-5 w-5 text-gray-400" />}
                  </button>

                  <AnimatePresence>
                    {expandedModules.includes(module.id) && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-gray-50"
                      >
                        <div className="p-2">
                          {module.lessons.map((lesson) => (
                            <Link
                              key={lesson.id}
                              to={`/learning/${course.id}/${lesson.id}`}
                              className="flex items-center justify-between rounded-xl p-4 transition-colors hover:bg-blue-50 group"
                            >
                              <div className="flex items-center gap-3">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-400 group-hover:bg-blue-100 group-hover:text-blue-600">
                                  <Play className="h-4 w-4 fill-current" />
                                </div>
                                <span className="text-sm font-medium text-gray-700 group-hover:text-blue-700">{lesson.title}</span>
                              </div>
                              <span className="text-xs text-gray-400">{lesson.duration}</span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )) : (
                <div className="rounded-2xl border border-dashed border-gray-300 p-12 text-center">
                  <p className="text-gray-500">Course content will be available soon.</p>
                </div>
              )}
            </div>

            <div className="mt-16">
              <h2 className="mb-8 text-2xl font-bold text-gray-900">What you'll learn</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  'Comprehensive understanding of core concepts',
                  'Real-world application of theories',
                  'Problem-solving with AI assistance',
                  'Preparation for competitive exams',
                  'Interactive quizzes and assessments',
                  'Doubt resolution by expert educators'
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-green-500" />
                    <span className="text-sm text-gray-600">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="rounded-3xl bg-blue-900 p-8 text-white shadow-xl shadow-blue-900/20">
              <h3 className="mb-6 text-xl font-bold">AI Learning Assistant</h3>
              <p className="mb-8 text-sm text-blue-100 leading-relaxed">
                This course features our advanced AI tutor that provides:
              </p>
              <ul className="space-y-4">
                {[
                  { title: 'Personalized Feedback', desc: 'Get instant feedback on your practice answers.' },
                  { title: 'Smart Summaries', desc: 'AI-generated notes for quick revision.' },
                  { title: 'Doubt Solver', desc: '24/7 assistance for any question you have.' }
                ].map((feature, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-blue-300">
                      <span className="text-xs font-bold">{i + 1}</span>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold">{feature.title}</h4>
                      <p className="text-xs text-blue-200/70">{feature.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <button className="mt-10 w-full rounded-xl bg-white py-3 text-sm font-bold text-blue-900 transition-all hover:bg-blue-50">
                Learn More About AI
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
