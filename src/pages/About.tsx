import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Target, Users, Shield, Zap, Globe } from 'lucide-react';

export default function About() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero */}
      <section className="bg-white py-24 border-b">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-extrabold text-gray-900 md:text-7xl"
          >
            Our Vision for <span className="text-blue-600">Shiksha AI</span>
          </motion.h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600">
            Revolutionizing digital education in India through AI-powered personalization and high-quality content.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 items-center">
          <div>
            <h2 className="mb-6 text-4xl font-bold text-gray-900">Empowering Every Student</h2>
            <p className="mb-8 text-lg text-gray-600 leading-relaxed">
              Inspired by the national DIKSHA platform, Shiksha AI aims to bridge the gap between traditional classroom learning and digital innovation. We believe that every student learns differently, and our AI is built to respect that individuality.
            </p>
            <div className="space-y-6">
              {[
                { title: 'Accessibility', desc: 'Free, high-quality content accessible to everyone, everywhere.', icon: Globe },
                { title: 'Innovation', desc: 'Using cutting-edge AI to solve real learning problems.', icon: Zap },
                { title: 'Community', desc: 'A collaborative platform for teachers, students, and parents.', icon: Users },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl bg-blue-600 overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80"
                alt="Students learning"
                className="h-full w-full object-cover opacity-80"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 rounded-3xl bg-white p-8 shadow-2xl border border-gray-100">
              <div className="text-4xl font-extrabold text-blue-600">100k+</div>
              <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">Active Learners</div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Features */}
      <section className="bg-gray-50 py-24">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-gray-900">The Power of AI in Shiksha</h2>
            <p className="mt-4 text-gray-600">How we use technology to enhance your learning experience</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                title: 'Personalized Learning Paths',
                desc: 'Our AI analyzes your test scores and learning speed to create a custom curriculum just for you.',
                icon: Target
              },
              {
                title: 'Instant Doubt Resolution',
                desc: 'Ask any question and get immediate, step-by-step explanations from our AI tutor.',
                icon: Sparkles
              },
              {
                title: 'Predictive Analytics',
                desc: 'We identify potential weak areas before they become problems, suggesting remedial content.',
                icon: Shield
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="rounded-3xl bg-white p-10 shadow-sm border border-gray-100"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="mb-4 text-xl font-bold text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
