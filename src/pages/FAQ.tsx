import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, HelpCircle, Search } from 'lucide-react';
import { cn } from '../lib/utils';

const FAQS = [
  {
    question: 'What is Shiksha AI?',
    answer: 'Shiksha AI is an advanced digital learning platform inspired by DIKSHA. It uses AI to provide personalized learning paths, instant doubt resolution, and performance tracking for students.'
  },
  {
    question: 'Is Shiksha AI free to use?',
    answer: 'Yes, Shiksha AI is committed to providing high-quality educational content for free to all students and teachers.'
  },
  {
    question: 'How does the AI Doubt Resolution work?',
    answer: 'When you ask a question in the Doubt section of a lesson, our AI tutor analyzes the context of the lesson and provides a step-by-step explanation instantly.'
  },
  {
    question: 'Can I contribute content to the platform?',
    answer: 'Absolutely! Educators can use the "Contribute" page to upload video lessons, notes, and quizzes. All content goes through a quality review process before being published.'
  },
  {
    question: 'How are the weekly tests structured?',
    answer: 'Weekly tests are MCQ-based assessments designed to test your understanding of the topics covered during the week. AI then provides a detailed analysis of your performance.'
  }
];

export default function FAQ() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = FAQS.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-20 max-w-3xl">
      <div className="mb-16 text-center">
        <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <HelpCircle className="h-10 w-10" />
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900">Frequently Asked Questions</h1>
        <p className="mt-4 text-gray-600">Everything you need to know about Shiksha AI</p>
      </div>

      <div className="mb-12 relative">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search for answers..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-2xl border border-gray-200 bg-white p-5 pl-12 text-lg focus:border-blue-500 focus:outline-none shadow-sm"
        />
      </div>

      <div className="space-y-4">
        {filteredFaqs.map((faq, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <button
              onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
              className="flex w-full items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
            >
              <span className="font-bold text-gray-900">{faq.question}</span>
              {expandedIndex === i ? <ChevronUp className="h-5 w-5 text-blue-600" /> : <ChevronDown className="h-5 w-5 text-gray-400" />}
            </button>
            <AnimatePresence>
              {expandedIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-gray-50"
                >
                  <div className="p-6 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {filteredFaqs.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-gray-500">No results found for your search.</p>
        </div>
      )}

      <div className="mt-20 rounded-3xl bg-blue-50 p-10 text-center border border-blue-100">
        <h3 className="text-xl font-bold text-gray-900 mb-2">Still have questions?</h3>
        <p className="text-gray-600 mb-6">We're here to help you with anything you need.</p>
        <button className="rounded-xl bg-blue-600 px-8 py-3 font-bold text-white hover:bg-blue-700 transition-all">
          Contact Support
        </button>
      </div>
    </div>
  );
}
