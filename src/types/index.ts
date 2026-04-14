export type UserRole = 'student' | 'teacher' | 'parent' | 'admin';

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  earnedAt: string;
}

export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  role: UserRole;
  xp: number;
  streak: number;
  badges: Badge[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  category: string;
  class: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  progress?: number;
  enrolled?: boolean;
  modules: Module[];
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  videoUrl: string;
  duration: string;
  content?: string;
}

export interface UserProgress {
  courseId: string;
  completedLessons: string[];
  lastAccessed: string;
}

export interface Doubt {
  id: string;
  courseId: string;
  lessonId: string;
  userId: string;
  userName: string;
  question: string;
  answer?: string;
  teacherName?: string;
  upvotes: number;
  createdAt: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface QuizResult {
  score: number;
  total: number;
  topicPerformance: {
    topic: string;
    score: number;
    total: number;
  }[];
  aiSuggestions: string[];
}
