import { Course } from './types';

export const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Mathematics: Algebra Fundamentals',
    description: 'Master the basics of algebra, from linear equations to quadratic functions with AI-powered practice.',
    thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80',
    category: 'Mathematics',
    class: 'Class 10',
    difficulty: 'Beginner',
    progress: 45,
    enrolled: true,
    modules: [
      {
        id: 'm1',
        title: 'Introduction to Variables',
        lessons: [
          { 
            id: 'l1', 
            title: 'What are Variables?', 
            videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', 
            duration: '10:00',
            content: 'Variables are symbols (usually letters like x, y, or z) used to represent unknown numbers in mathematical expressions and equations. They allow us to write general formulas and solve problems where some values are not yet known. For example, in the expression 2x + 5, x is the variable.'
          },
          { 
            id: 'l2', 
            title: 'Basic Expressions', 
            videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', 
            duration: '12:00',
            content: 'Mathematical expressions are combinations of numbers, variables, and operations (like +, -, *, /). Unlike equations, expressions do not have an equals sign. Simplifying expressions involves combining like terms and following the order of operations (PEMDAS/BODMAS).'
          },
        ]
      },
      {
        id: 'm2',
        title: 'Linear Equations',
        lessons: [
          { 
            id: 'l3', 
            title: 'Solving for X', 
            videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', 
            duration: '15:00',
            content: 'Solving linear equations means finding the value of the variable that makes the equation true. The goal is to isolate the variable on one side of the equation using inverse operations. For example, if x + 5 = 10, we subtract 5 from both sides to find x = 5.'
          },
          { 
            id: 'l4', 
            title: 'Word Problems', 
            videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', 
            duration: '20:00',
            content: 'Word problems involve translating real-world scenarios into mathematical equations. Key steps include identifying the unknown (variable), setting up the equation based on the relationships described, and solving for the variable.'
          },
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'Physics: Laws of Motion',
    description: 'Explore Newtons laws of motion with interactive simulations and real-world examples.',
    thumbnail: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=800&q=80',
    category: 'Science',
    class: 'Class 9',
    difficulty: 'Intermediate',
    progress: 0,
    enrolled: false,
    modules: []
  },
  {
    id: '3',
    title: 'Biology: The Cell Structure',
    description: 'Learn about the building blocks of life, cell organelles, and their functions.',
    thumbnail: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800&q=80',
    category: 'Science',
    class: 'Class 8',
    difficulty: 'Beginner',
    progress: 0,
    enrolled: false,
    modules: []
  },
  {
    id: '4',
    title: 'History: The Indian Freedom Struggle',
    description: 'A comprehensive journey through the major events and leaders of the Indian independence movement.',
    thumbnail: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80',
    category: 'Social Science',
    class: 'Class 10',
    difficulty: 'Intermediate',
    progress: 0,
    enrolled: false,
    modules: []
  }
];
