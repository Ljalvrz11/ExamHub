import { User, Class, Exam, Submission } from '../types';

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@examhub.com', role: 'admin', department: 'Administration', phone: '+1 (555) 000-0001', joinedAt: '2024-01-01' },
  { id: '2', name: 'Dr. Sarah Johnson', email: 'sarah@examhub.com', role: 'teacher', department: 'Mathematics', joinedAt: '2024-01-15' },
  { id: '3', name: 'Prof. Michael Chen', email: 'mchen@examhub.com', role: 'teacher', department: 'Computer Science', joinedAt: '2024-02-01' },
  { id: '4', name: 'Alice Smith', email: 'alice@examhub.com', role: 'student', department: 'Mathematics', joinedAt: '2024-02-10' },
  { id: '5', name: 'David Brown', email: 'david@examhub.com', role: 'student', department: 'Computer Science', joinedAt: '2024-02-05' },
  { id: '6', name: 'Emily White', email: 'emily@examhub.com', role: 'student', department: 'Computer Science', joinedAt: '2024-02-10' },
  { id: '7', name: 'Bob Wilson', email: 'bob@examhub.com', role: 'student', department: 'Computer Science', joinedAt: '2024-02-15' },
  { id: '8', name: 'Carol Davis', email: 'carol@examhub.com', role: 'student', department: 'Mathematics', joinedAt: '2024-02-20' },
  { id: '9', name: 'Frank Miller', email: 'frank@examhub.com', role: 'student', department: 'Physics', joinedAt: '2024-03-01' },
];

export const MOCK_CLASSES: Class[] = [
  { id: 'c1', name: 'Mathematics 101', subject: 'Mathematics', code: 'MATH01', description: 'Introductory mathematics covering algebra, geometry, and calculus fundamentals.', teacherId: '2', teacherName: 'Dr. Sarah Johnson', studentCount: 4, examCount: 1 },
  { id: 'c2', name: 'Physics Advanced', subject: 'Physics', code: 'PHYS01', description: 'Advanced physics covering mechanics, thermodynamics, and electromagnetism.', teacherId: '2', teacherName: 'Dr. Sarah Johnson', studentCount: 2, examCount: 0 },
  { id: 'c3', name: 'CS Fundamentals', subject: 'Computer Science', code: 'CS001', description: 'Introduction to programming and computer science fundamentals.', teacherId: '3', teacherName: 'Prof. Michael Chen', studentCount: 4, examCount: 2 },
  { id: 'c4', name: 'Data Structures & Algorithms', subject: 'Computer Science', code: 'DSA01', description: 'Advanced data structures and algorithm design and analysis.', teacherId: '3', teacherName: 'Prof. Michael Chen', studentCount: 3, examCount: 1 },
];

export const MOCK_EXAMS: Exam[] = [
  {
    id: 'e1', title: 'Algebra Midterm', classId: 'c1', className: 'Mathematics 101',
    teacherId: '2', teacherName: 'Dr. Sarah Johnson',
    description: 'Covers chapters 1-5: linear equations, quadratic equations, and polynomials.',
    status: 'completed', duration: 60, totalMarks: 100, passMark: 50,
    questions: [
      { id: 'q1', type: 'mcq', text: 'What is the solution to 2x + 4 = 10?', marks: 25, options: ['x = 2', 'x = 3', 'x = 4', 'x = 5'], correctAnswer: 1 },
      { id: 'q2', type: 'short_answer', text: 'Factor the polynomial x² - 5x + 6.', marks: 25 },
      { id: 'q3', type: 'mcq', text: 'Which is a quadratic equation?', marks: 25, options: ['2x+1=0', 'x²+3x-4=0', 'x³-1=0', 'None'], correctAnswer: 1 },
      { id: 'q4', type: 'essay', text: 'Explain the quadratic formula and its applications.', marks: 25 },
    ],
    startDate: '2026-02-15T09:00:00', submissionCount: 4, gradedCount: 4,
  },
  {
    id: 'e2', title: 'Algebra Final Exam', classId: 'c1', className: 'Mathematics 101',
    teacherId: '2', teacherName: 'Dr. Sarah Johnson',
    description: 'Comprehensive final covering all algebra topics from the semester.',
    status: 'published', duration: 120, totalMarks: 200, passMark: 100,
    questions: [{ id: 'q5', type: 'short_answer', text: 'Solve the system of equations.', marks: 200 }],
    startDate: '2026-04-01T09:00:00', submissionCount: 0, gradedCount: 0,
  },
  {
    id: 'e3', title: 'Programming Fundamentals Test', classId: 'c3', className: 'CS Fundamentals',
    teacherId: '3', teacherName: 'Prof. Michael Chen',
    description: 'Test covering variables, loops, functions, and basic algorithms.',
    status: 'completed', duration: 90, totalMarks: 100, passMark: 50,
    questions: [
      { id: 'q6', type: 'mcq', text: 'What is a variable?', marks: 25, options: ['A fixed value', 'A named storage location', 'A function', 'A loop'], correctAnswer: 1 },
      { id: 'q7', type: 'short_answer', text: 'Write a loop to print 1 to 10.', marks: 25 },
      { id: 'q8', type: 'mcq', text: 'What does a function return?', marks: 25, options: ['Always nothing', 'A value or nothing', 'Only strings', 'Only numbers'], correctAnswer: 1 },
      { id: 'q9', type: 'essay', text: 'Explain recursion.', marks: 25 },
    ],
    startDate: '2026-02-20T10:00:00', submissionCount: 4, gradedCount: 4,
  },
  {
    id: 'e4', title: 'DSA Final Exam', classId: 'c4', className: 'Data Structures & Algorithms',
    teacherId: '3', teacherName: 'Prof. Michael Chen',
    description: 'Final exam covering trees, graphs, sorting, and dynamic programming.',
    status: 'published', duration: 120, totalMarks: 150, passMark: 75,
    questions: [], startDate: '2026-03-10T09:00:00', submissionCount: 0, gradedCount: 0,
  },
  {
    id: 'e5', title: 'Calculus Quiz 1', classId: 'c1', className: 'Mathematics 101',
    teacherId: '2', teacherName: 'Dr. Sarah Johnson',
    description: 'Short quiz on limits and derivatives.',
    status: 'published', duration: 30, totalMarks: 50, passMark: 25,
    questions: [
      { id: 'q10', type: 'mcq', text: 'What is the limit of 1/x as x approaches infinity?', marks: 20, options: ['1', '0', 'Infinity', 'Undefined'], correctAnswer: 1 },
      { id: 'q11', type: 'short_answer', text: 'Find the derivative of f(x) = x³.', marks: 15 },
      { id: 'q12', type: 'mcq', text: 'What is d/dx(sin x)?', marks: 15, options: ['-cos x', 'cos x', '-sin x', 'tan x'], correctAnswer: 1 },
    ],
    startDate: '2026-03-05T10:00:00', submissionCount: 2, gradedCount: 1,
  },
  {
    id: 'e6', title: 'Physics Mechanics', classId: 'c2', className: 'Physics Advanced',
    teacherId: '2', teacherName: 'Dr. Sarah Johnson',
    description: 'Covers Newtonian mechanics, momentum, and energy conservation.',
    status: 'completed', duration: 90, totalMarks: 100, passMark: 50,
    questions: [
      { id: 'q13', type: 'mcq', text: 'What is Newton\'s second law?', marks: 25, options: ['F=ma', 'E=mc²', 'v=d/t', 'p=mv'], correctAnswer: 0 },
      { id: 'q14', type: 'short_answer', text: 'Calculate kinetic energy of a 5kg object moving at 10 m/s.', marks: 25 },
      { id: 'q15', type: 'mcq', text: 'What is the SI unit of force?', marks: 25, options: ['Watt', 'Joule', 'Newton', 'Pascal'], correctAnswer: 2 },
      { id: 'q16', type: 'essay', text: 'Explain conservation of energy.', marks: 25 },
    ],
    startDate: '2026-02-25T09:00:00', submissionCount: 2, gradedCount: 2,
  },
  {
    id: 'e7', title: 'new exam 2', classId: 'c1', className: 'Mathematics 101',
    teacherId: '2', teacherName: 'Dr. Sarah Johnson',
    description: 'heh', status: 'published', duration: 60, totalMarks: 100, passMark: 50,
    questions: [{ id: 'q17', type: 'short_answer', text: 'Test question 1', marks: 10 }],
    submissionCount: 0, gradedCount: 0,
  },
];

export const MOCK_SUBMISSIONS: Submission[] = [
  { id: 's1', examId: 'e1', examTitle: 'Algebra Midterm', studentId: '8', studentName: 'Carol Davis', classId: 'c1', className: 'Mathematics 101', status: 'graded', score: 58, totalMarks: 100, grade: 'C+', submittedAt: '2026-02-15T10:45:00', answers: {} },
  { id: 's2', examId: 'e6', examTitle: 'Physics Mechanics', studentId: '5', studentName: 'David Brown', classId: 'c2', className: 'Physics Advanced', status: 'graded', score: 98, totalMarks: 100, grade: 'A+', submittedAt: '2026-02-25T11:00:00', answers: {} },
  { id: 's3', examId: 'e1', examTitle: 'Algebra Midterm', studentId: '4', studentName: 'Alice Smith', classId: 'c1', className: 'Mathematics 101', status: 'graded', score: 87, totalMarks: 100, grade: 'A', submittedAt: '2026-02-15T10:55:00', answers: {} },
  { id: 's4', examId: 'e3', examTitle: 'Programming Fundamentals Test', studentId: '7', studentName: 'Bob Wilson', classId: 'c3', className: 'CS Fundamentals', status: 'graded', score: 93, totalMarks: 100, grade: 'A+', submittedAt: '2026-02-20T11:30:00', answers: {} },
  { id: 's5', examId: 'e3', examTitle: 'Programming Fundamentals Test', studentId: '8', studentName: 'Carol Davis', classId: 'c3', className: 'CS Fundamentals', status: 'graded', score: 70, totalMarks: 100, grade: 'B', submittedAt: '2026-02-20T11:20:00', answers: {} },
  { id: 's6', examId: 'e5', examTitle: 'Calculus Quiz 1', studentId: '8', studentName: 'Carol Davis', classId: 'c1', className: 'Mathematics 101', status: 'submitted', totalMarks: 50, submittedAt: '2026-03-05T10:28:00', answers: {} },
  { id: 's7', examId: 'e2', examTitle: 'Algebra Final Exam', studentId: '4', studentName: 'Alice Smith', classId: 'c1', className: 'Mathematics 101', status: 'submitted', totalMarks: 200, submittedAt: '2026-04-01T10:30:00', answers: {} },
  { id: 's8', examId: 'e5', examTitle: 'Calculus Quiz 1', studentId: '4', studentName: 'Alice Smith', classId: 'c1', className: 'Mathematics 101', status: 'submitted', totalMarks: 50, submittedAt: '2026-03-05T10:25:00', answers: {} },
  { id: 's9', examId: 'e6', examTitle: 'Physics Mechanics', studentId: '9', studentName: 'Frank Miller', classId: 'c2', className: 'Physics Advanced', status: 'graded', score: 74, totalMarks: 100, grade: 'B', submittedAt: '2026-02-25T10:50:00', answers: {} },
  { id: 's10', examId: 'e1', examTitle: 'Algebra Midterm', studentId: '6', studentName: 'Emily White', classId: 'c1', className: 'Mathematics 101', status: 'graded', score: 91, totalMarks: 100, grade: 'A+', submittedAt: '2026-02-15T10:40:00', answers: {} },
];

export const STUDENT_CLASSES: Record<string, string[]> = {
  '4': ['c1', 'c2'],
  '5': ['c2', 'c3'],
  '6': ['c1', 'c3'],
  '7': ['c3', 'c4'],
  '8': ['c1', 'c3'],
  '9': ['c2'],
};
