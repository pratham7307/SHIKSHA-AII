import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Upload, Video, FileText, Tag, PlusCircle, CheckCircle2, ArrowRight, Info } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Contribute() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    class: '',
    tags: '',
  });

  const handleNext = () => setStep(prev => prev + 1);

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900">Contribute Content</h1>
        <p className="mt-2 text-gray-600">Join our community of educators and help students learn better</p>
      </div>

      <div className="mb-12 flex items-center justify-center gap-4">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full font-bold transition-all",
              step === s ? "bg-blue-600 text-white shadow-lg shadow-blue-200" :
              step > s ? "bg-green-500 text-white" : "bg-gray-100 text-gray-400"
            )}>
              {step > s ? <CheckCircle2 className="h-5 w-5" /> : s}
            </div>
            {s < 3 && <div className={cn("h-1 w-12 rounded-full", step > s ? "bg-green-500" : "bg-gray-100")}></div>}
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-white p-10 shadow-xl shadow-gray-200/50 border border-gray-100">
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            <div className="flex items-center gap-4 rounded-2xl bg-blue-50 p-6 border border-blue-100">
              <Info className="h-6 w-6 text-blue-600 shrink-0" />
              <p className="text-sm text-blue-800">
                Ensure your content follows our quality guidelines. High-quality videos and clear descriptions help students learn faster.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Course Title</label>
                <input
                  type="text"
                  placeholder="e.g. Advanced Calculus for Class 12"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm focus:border-blue-500 focus:outline-none"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                <textarea
                  rows={4}
                  placeholder="Briefly describe what students will learn..."
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm focus:border-blue-500 focus:outline-none"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                  <select
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm focus:border-blue-500 focus:outline-none"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option value="">Select Category</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Science">Science</option>
                    <option value="Social Science">Social Science</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Class</label>
                  <select
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm focus:border-blue-500 focus:outline-none"
                    value={formData.class}
                    onChange={(e) => setFormData({ ...formData, class: e.target.value })}
                  >
                    <option value="">Select Class</option>
                    <option value="Class 8">Class 8</option>
                    <option value="Class 9">Class 9</option>
                    <option value="Class 10">Class 10</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              onClick={handleNext}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 font-bold text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700"
            >
              Next Step <ArrowRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            <div className="rounded-3xl border-2 border-dashed border-gray-200 p-12 text-center hover:border-blue-400 transition-colors group cursor-pointer">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-100">
                <Upload className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Upload Video Lessons</h3>
              <p className="mt-2 text-gray-500">Drag and drop your video files here, or click to browse</p>
              <p className="mt-1 text-xs text-gray-400">MP4, MOV or AVI (Max 500MB per file)</p>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-gray-900">Lesson List</h4>
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Video className="h-5 w-5 text-gray-400" />
                  <span className="text-sm font-medium text-gray-600 italic">No lessons uploaded yet</span>
                </div>
                <button className="flex items-center gap-2 text-sm font-bold text-blue-600">
                  <PlusCircle className="h-4 w-4" /> Add Lesson
                </button>
              </div>
            </div>

            <div className="flex gap-4">
              <button onClick={() => setStep(1)} className="flex-1 rounded-xl border py-4 font-bold text-gray-600 hover:bg-gray-50">
                Back
              </button>
              <button onClick={handleNext} className="flex-[2] rounded-xl bg-blue-600 py-4 font-bold text-white shadow-lg shadow-blue-200 hover:bg-blue-700">
                Continue to Review
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="text-center space-y-8">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-green-600">
              <CheckCircle2 className="h-12 w-12" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Ready to Publish!</h2>
              <p className="mt-2 text-gray-600">Your course "{formData.title || 'Untitled Course'}" is ready for review.</p>
            </div>
            <div className="rounded-2xl bg-gray-50 p-6 text-left space-y-4">
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-gray-500 font-medium">Category</span>
                <span className="text-sm font-bold text-gray-900">{formData.category || 'Not set'}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-gray-500 font-medium">Class</span>
                <span className="text-sm font-bold text-gray-900">{formData.class || 'Not set'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500 font-medium">Lessons</span>
                <span className="text-sm font-bold text-gray-900">0 Lessons</span>
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setStep(2)} className="flex-1 rounded-xl border py-4 font-bold text-gray-600 hover:bg-gray-50">
                Edit Content
              </button>
              <button className="flex-[2] rounded-xl bg-green-600 py-4 font-bold text-white shadow-lg shadow-green-200 hover:bg-green-700">
                Submit for Review
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
