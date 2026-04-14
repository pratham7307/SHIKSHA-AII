import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Timer, AlertCircle, CheckCircle2, ChevronRight, ArrowRight, BarChart2, Sparkles, Award } from 'lucide-react';
import { MOCK_COURSES } from '../mockData';
import { cn } from '../lib/utils';

import { useAuth } from '../context/AuthContext';

const MOCK_QUESTIONS = [
  {
    id: 'q1',
    question: 'What is the value of X in the equation 2X + 5 = 15?',
    options: ['3', '5', '10', '7'],
    correctAnswer: 1,
    explanation: 'Subtract 5 from both sides: 2X = 10. Then divide by 2: X = 5.'
  },
  {
    id: 'q2',
    question: 'Which of the following is a variable in the expression 3y - 4?',
    options: ['3', 'y', '4', '-4'],
    correctAnswer: 1,
    explanation: 'A variable is a symbol used to represent an unknown value. In 3y - 4, "y" is the variable.'
  },
  {
    id: 'q3',
    question: 'If a = 2 and b = 3, what is the value of 2a + 3b?',
    options: ['10', '12', '13', '15'],
    correctAnswer: 2,
    explanation: 'Substitute a=2 and b=3: 2(2) + 3(3) = 4 + 9 = 13.'
  }
];

export default function Test() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { awardBadge, addXP } = useAuth();
  const course = MOCK_COURSES.find(c => c.id === courseId);
  const [currentStep, setCurrentStep] = useState<'start' | 'quiz' | 'result'>('start');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes

  useEffect(() => {
    if (currentStep === 'result') {
      const score = calculateScore();
      const percentage = Math.round((score / MOCK_QUESTIONS.length) * 100);
      
      // Award XP for finishing test
      addXP(percentage * 5);

      // Award Quiz Master badge for 100%
      if (percentage === 100) {
        awardBadge({
          id: 'b-quiz-master',
          name: 'Quiz Master',
          description: 'Achieved a perfect score on a weekly assessment.',
          icon: '🏆',
          color: 'bg-blue-100',
          earnedAt: new Date().toISOString()
        });
      }
    }
  }, [currentStep]);

  useEffect(() => {
    let timer: any;
    if (currentStep === 'quiz' && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0) {
      setCurrentStep('result');
    }
    return () => clearInterval(timer);
  }, [currentStep, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < MOCK_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setCurrentStep('result');
    }
  };

  const calculateScore = () => {
    return answers.reduce((score, answer, index) => {
      return score + (answer === MOCK_QUESTIONS[index].correctAnswer ? 1 : 0);
    }, 0);
  };

  if (currentStep === 'start') {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center text-center">
        <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-orange-100 text-orange-600">
          <Timer className="h-12 w-12" />
        </div>
        <h1 className="mb-4 text-4xl font-extrabold text-gray-900">Weekly Assessment</h1>
        <p className="mb-10 max-w-lg text-lg text-gray-600">
          Test your knowledge of {course?.title}. This test contains {MOCK_QUESTIONS.length} questions and you have 10 minutes to complete it.
        </p>
        <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-3 w-full max-w-3xl">
          {[
            { label: 'Questions', value: MOCK_QUESTIONS.length, icon: AlertCircle },
            { label: 'Time Limit', value: '10 Mins', icon: Timer },
            { label: 'Passing Score', value: '60%', icon: CheckCircle2 },
          ].map((item, i) => (
            <div key={i} className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
              <item.icon className="mx-auto mb-3 h-6 w-6 text-blue-600" />
              <div className="text-xl font-bold text-gray-900">{item.value}</div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">{item.label}</div>
            </div>
          ))}
        </div>
        <button
          onClick={() => setCurrentStep('quiz')}
          className="rounded-2xl bg-blue-600 px-12 py-4 font-bold text-white shadow-xl shadow-blue-200 transition-all hover:bg-blue-700"
        >
          Start Assessment
        </button>
      </div>
    );
  }

  if (currentStep === 'quiz') {
    const question = MOCK_QUESTIONS[currentQuestionIndex];
    return (
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
              {currentQuestionIndex + 1}
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Question {currentQuestionIndex + 1} of {MOCK_QUESTIONS.length}</h2>
              <div className="mt-1 h-1.5 w-48 rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all"
                  style={{ width: `${((currentQuestionIndex + 1) / MOCK_QUESTIONS.length) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 text-red-600 font-bold">
            <Timer className="h-5 w-5" />
            <span>{formatTime(timeLeft)}</span>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-10 shadow-xl shadow-gray-200/50 border border-gray-100">
          <h3 className="mb-10 text-2xl font-bold text-gray-900 leading-relaxed">{question.question}</h3>
          <div className="space-y-4">
            {question.options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                className={cn(
                  "w-full rounded-2xl border-2 p-6 text-left font-bold transition-all flex items-center justify-between group",
                  answers[currentQuestionIndex] === i
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-gray-100 bg-gray-50 text-gray-600 hover:border-blue-200 hover:bg-white"
                )}
              >
                <span>{option}</span>
                <div className={cn(
                  "h-6 w-6 rounded-full border-2 flex items-center justify-center transition-all",
                  answers[currentQuestionIndex] === i
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-gray-300 group-hover:border-blue-400"
                )}>
                  {answers[currentQuestionIndex] === i && <CheckCircle2 className="h-4 w-4" />}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-end">
          <button
            onClick={nextQuestion}
            disabled={answers[currentQuestionIndex] === undefined}
            className="flex items-center gap-2 rounded-2xl bg-blue-600 px-10 py-4 font-bold text-white shadow-xl shadow-blue-200 transition-all hover:bg-blue-700 disabled:opacity-50"
          >
            {currentQuestionIndex === MOCK_QUESTIONS.length - 1 ? 'Finish Test' : 'Next Question'}
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    );
  }

  const score = calculateScore();
  const percentage = Math.round((score / MOCK_QUESTIONS.length) * 100);

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900">Assessment Result</h1>
        <p className="mt-2 text-gray-600">Here's how you performed in this week's test</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <div className="rounded-3xl bg-white p-8 shadow-xl shadow-gray-200/50 border border-gray-100 text-center">
            <div className="relative mx-auto mb-8 h-40 w-40">
              <svg className="h-full w-full" viewBox="0 0 100 100">
                <circle className="text-gray-100" strokeWidth="8" stroke="currentColor" fill="transparent" r="40" cx="50" cy="50" />
                <circle
                  className={cn(percentage >= 60 ? "text-green-500" : "text-red-500")}
                  strokeWidth="8"
                  strokeDasharray={251.2}
                  strokeDashoffset={251.2 - (251.2 * percentage) / 100}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                  r="40"
                  cx="50"
                  cy="50"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-extrabold text-gray-900">{percentage}%</span>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Score</span>
              </div>
            </div>
            <h3 className="mb-2 text-2xl font-bold text-gray-900">
              {percentage >= 60 ? 'Congratulations!' : 'Keep Practicing!'}
            </h3>
            <p className="mb-8 text-sm text-gray-500">
              You answered {score} out of {MOCK_QUESTIONS.length} questions correctly.
            </p>
            <div className="flex flex-col gap-4">
              <Link to="/dashboard" className="rounded-xl bg-blue-600 py-3 font-bold text-white hover:bg-blue-700">
                Go to Dashboard
              </Link>
              <button onClick={() => { setCurrentStep('quiz'); setCurrentQuestionIndex(0); setAnswers([]); setTimeLeft(600); }} className="rounded-xl border py-3 font-bold text-gray-600 hover:bg-gray-50">
                Retake Test
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          {/* AI Suggestions */}
          <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-white shadow-xl shadow-blue-600/20">
            <div className="mb-6 flex items-center gap-3">
              <Sparkles className="h-6 w-6 text-blue-300" />
              <h2 className="text-xl font-bold">AI Personalized Suggestions</h2>
            </div>
            <div className="space-y-6">
              <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm border border-white/10">
                <h4 className="mb-2 font-bold text-blue-200">Topic Performance</h4>
                <div className="space-y-3">
                  {[
                    { topic: 'Algebra Basics', status: 'Mastered', color: 'text-green-400' },
                    { topic: 'Linear Equations', status: 'Needs Improvement', color: 'text-yellow-400' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <span>{item.topic}</span>
                      <span className={cn("font-bold", item.color)}>{item.status}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-sm text-blue-100">Based on your answers, we recommend:</p>
                <ul className="space-y-3">
                  {[
                    'Review the "Solving for X" video in Module 2.',
                    'Practice 10 more problems on linear equations.',
                    'Read the AI summary for "Word Problems" lesson.'
                  ].map((rec, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <div className="h-5 w-5 shrink-0 rounded-full bg-blue-400/20 flex items-center justify-center text-[10px] font-bold">
                        {i + 1}
                      </div>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Question Review */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900">Question Review</h2>
            {MOCK_QUESTIONS.map((q, i) => (
              <div key={q.id} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-bold text-gray-400">Question {i + 1}</span>
                  {answers[i] === q.correctAnswer ? (
                    <span className="flex items-center gap-1 text-xs font-bold text-green-500 uppercase tracking-wider">
                      <CheckCircle2 className="h-4 w-4" /> Correct
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-xs font-bold text-red-500 uppercase tracking-wider">
                      <AlertCircle className="h-4 w-4" /> Incorrect
                    </span>
                  )}
                </div>
                <p className="mb-4 font-bold text-gray-900">{q.question}</p>
                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="mb-1 text-xs font-bold text-gray-400 uppercase tracking-wider">Explanation</div>
                  <p className="text-sm text-gray-600">{q.explanation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
