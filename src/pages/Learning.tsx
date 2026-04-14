import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Play, FileText, HelpCircle, MessageSquare, ThumbsUp, Send, ChevronRight, ChevronLeft, Star, Sparkles } from 'lucide-react';
import { MOCK_COURSES } from '../mockData';
import { cn } from '../lib/utils';
import { AITutorChat } from '../components/learning/AITutorChat';
import { useAuth } from '../context/AuthContext';

export default function Learning() {
  const { courseId, lessonId } = useParams();
  const course = MOCK_COURSES.find(c => c.id === courseId);
  const [activeTab, setActiveTab] = useState('notes');
  const [question, setQuestion] = useState('');
  const [doubts, setDoubts] = useState([
    {
      id: 'd1',
      userName: 'Rahul Sharma',
      question: 'How do we handle negative variables in linear equations?',
      answer: 'When moving a negative variable across the equals sign, its sign changes to positive. Alternatively, you can multiply the entire equation by -1.',
      teacherName: 'AI Tutor',
      upvotes: 12,
      createdAt: '2 hours ago'
    }
  ]);

  const { awardBadge, addXP } = useAuth();

  if (!course) return <div>Course not found</div>;

  const currentModule = course.modules.find(m => m.lessons.some(l => l.id === lessonId));
  const currentLesson = currentModule?.lessons.find(l => l.id === lessonId);

  const handleAskQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    const newDoubt = {
      id: Date.now().toString(),
      userName: 'You',
      question: question,
      upvotes: 0,
      createdAt: 'Just now'
    };
    setDoubts([newDoubt, ...doubts]);
    setQuestion('');
    
    // Award Helper badge
    awardBadge({
      id: 'b-helper',
      name: 'Community Helper',
      description: 'Contributed to the learning community by asking a thoughtful question.',
      icon: '🤝',
      color: 'bg-green-100',
      earnedAt: new Date().toISOString()
    });
    addXP(100);
  };

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-white">
      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-y-auto">
        {/* Video Player */}
        <div className="aspect-video w-full bg-black">
          <iframe
            className="h-full w-full"
            src={currentLesson?.videoUrl || 'https://www.youtube.com/embed/dQw4w9WgXcQ'}
            title="Video Player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        {/* Content Tabs */}
        <div className="flex-1 px-8 py-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{currentLesson?.title}</h1>
              <p className="text-sm text-gray-500">{course.title} • {currentModule?.title}</p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-bold text-gray-600 hover:bg-gray-50">
                <ChevronLeft className="h-4 w-4" /> Previous
              </button>
              <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700">
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mb-8 flex border-b">
            {[
              { id: 'notes', label: 'Notes', icon: FileText },
              { id: 'doubts', label: 'Doubts', icon: HelpCircle },
              { id: 'ai', label: 'AI Insights', icon: Sparkles },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 border-b-2 px-6 py-4 text-sm font-bold transition-all",
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                )}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="pb-20">
            {activeTab === 'notes' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="prose prose-blue max-w-none"
              >
                <h3 className="text-xl font-bold">Lesson Content</h3>
                <div className="mt-4 text-gray-600 leading-relaxed">
                  {currentLesson?.content || (
                    <>
                      <p>This lesson covers the foundational concepts of {currentLesson?.title}.</p>
                      <ul className="mt-4 space-y-4">
                        <li><strong>Variables:</strong> Symbols (usually letters) used to represent unknown numbers.</li>
                        <li><strong>Expressions:</strong> Mathematical phrases that can contain numbers, variables, and operators.</li>
                        <li><strong>Equations:</strong> Mathematical statements that two expressions are equal.</li>
                      </ul>
                    </>
                  )}
                </div>
                <div className="mt-8 rounded-2xl bg-blue-50 p-6 border border-blue-100">
                  <h4 className="mb-2 font-bold text-blue-900">AI Summary</h4>
                  <p className="text-sm text-blue-800/80">
                    This lesson introduces the foundational concept of {course.category.toLowerCase()}: {currentLesson?.title}.
                    Understanding these concepts is crucial for solving complex real-world problems.
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === 'doubts' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                <form onSubmit={handleAskQuestion} className="relative">
                  <input
                    type="text"
                    placeholder="Ask a question about this lesson..."
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 p-4 pr-14 text-sm focus:border-blue-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl bg-blue-600 p-2 text-white hover:bg-blue-700"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </form>

                <div className="space-y-6">
                  {doubts.map((doubt) => (
                    <div key={doubt.id} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                      <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                            {doubt.userName[0]}
                          </div>
                          <div>
                            <div className="text-sm font-bold text-gray-900">{doubt.userName}</div>
                            <div className="text-xs text-gray-400">{doubt.createdAt}</div>
                          </div>
                        </div>
                        <button className="flex items-center gap-1 text-xs font-bold text-gray-400 hover:text-blue-600">
                          <ThumbsUp className="h-4 w-4" /> {doubt.upvotes}
                        </button>
                      </div>
                      <p className="text-sm text-gray-700 font-medium mb-4">{doubt.question}</p>
                      {doubt.answer && (
                        <div className="rounded-xl bg-gray-50 p-4 border-l-4 border-blue-500">
                          <div className="mb-2 flex items-center gap-2">
                            <Sparkles className="h-3 w-3 text-blue-600" />
                            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">{doubt.teacherName}</span>
                          </div>
                          <p className="text-sm text-gray-600">{doubt.answer}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'ai' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 p-8 text-white">
                  <div className="mb-4 flex items-center gap-3">
                    <Sparkles className="h-6 w-6 text-blue-300" />
                    <h3 className="text-xl font-bold">AI Personalized Insights</h3>
                  </div>
                  <p className="text-blue-100 mb-6">
                    Based on your previous performance in Mathematics, here's what you should focus on:
                  </p>
                  <div className="space-y-4">
                    {[
                      'You tend to struggle with negative coefficients. Review Lesson 2.3.',
                      'Your solving speed is 20% faster than average. Keep it up!',
                      'Try the "Advanced Challenge" quiz for this module to test your limits.'
                    ].map((insight, i) => (
                      <div key={i} className="flex gap-3 bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                        <div className="h-2 w-2 mt-2 rounded-full bg-blue-300 shrink-0"></div>
                        <p className="text-sm">{insight}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-2xl border border-gray-100 p-6">
                    <h4 className="font-bold text-gray-900 mb-4">Recommended Practice</h4>
                    <div className="space-y-3">
                      {['Basic Variable Substitution', 'Expression Simplification'].map((item, i) => (
                        <button key={i} className="w-full text-left p-3 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-100 flex items-center justify-between group">
                          <span className="text-sm font-medium text-gray-700">{item}</span>
                          <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-gray-100 p-6">
                    <h4 className="font-bold text-gray-900 mb-4">Related Topics</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Geometry Basics', 'Number Systems', 'Logic'].map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-600">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Sidebar - Course Navigation */}
      <div className="hidden w-80 flex-col border-l bg-gray-50 lg:flex">
        <div className="p-6 border-b bg-white">
          <h3 className="font-bold text-gray-900">Course Content</h3>
          <div className="mt-2 h-2 w-full rounded-full bg-gray-100">
            <div className="h-full w-1/3 rounded-full bg-blue-600"></div>
          </div>
          <p className="mt-2 text-xs text-gray-500">8 of 24 lessons completed</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {course.modules.map((module) => (
            <div key={module.id} className="space-y-1">
              <h4 className="px-2 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">{module.title}</h4>
              {module.lessons.map((lesson) => (
                <Link
                  key={lesson.id}
                  to={`/learning/${course.id}/${lesson.id}`}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all",
                    lesson.id === lessonId
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                      : "text-gray-600 hover:bg-white hover:shadow-sm"
                  )}
                >
                  <div className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                    lesson.id === lessonId ? "bg-white/20" : "bg-gray-200"
                  )}>
                    {lesson.id === lessonId ? <Play className="h-3 w-3 fill-current" /> : '✓'}
                  </div>
                  <span className="line-clamp-1 font-medium">{lesson.title}</span>
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="p-6 border-t bg-white">
          <Link
            to={`/test/${course.id}`}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-3 font-bold text-white shadow-lg shadow-orange-200 transition-all hover:bg-orange-600"
          >
            Take Weekly Test
          </Link>
        </div>
      </div>

      <AITutorChat 
        courseTitle={course.title} 
        lessonTitle={currentLesson?.title || ''} 
        lessonContext={currentLesson?.content}
      />
    </div>
  );
}
