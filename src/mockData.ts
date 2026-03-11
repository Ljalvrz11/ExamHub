import { User, Exam, Submission, Class } from './types';

export const mockUsers: User[] = [
  { id: 'u1', name: 'Admin User', email: 'admin@examhub.com', role: 'admin', department: 'Administration', phone: '+1 (555) 000-0001', joinedAt: '2024-01-01' },
  { id: 'u2', name: 'Alice Smith', email: 'alice@examhub.com', role: 'student', department: 'Mathematics', joinedAt: '2024-01-15' },
  { id: 'u3', name: 'David Brown', email: 'david@examhub.com', role: 'student', department: 'Computer Science', joinedAt: '2024-02-05' },
  { id: 'u4', name: 'Dr. Sarah Johnson', email: 'sarah@examhub.com', role: 'teacher', department: 'Mathematics', joinedAt: '2024-01-15' },
  { id: 'u5', name: 'Prof. Michael Chen', email: 'mchen@examhub.com', role: 'teacher', department: 'Computer Science', joinedAt: '2024-02-01' },
  { id: 'u6', name: 'Emily White', email: 'emily@examhub.com', role: 'student', department: 'Computer Science', joinedAt: '2024-02-10' },
  { id: 'u7', name: 'Bob Wilson', email: 'bob@examhub.com', role: 'student', department: 'Computer Science', joinedAt: '2024-02-12' },
  { id: 'u8', name: 'Carol Davis', email: 'carol@examhub.com', role: 'student', department: 'Mathematics', joinedAt: '2024-02-15' },
];

export const mockClasses: Class[] = [
  { id: 'c1', name: 'Mathematics 101', subject: 'Mathematics', description: 'Introductory mathematics covering algebra, geometry, and calculus fundamentals.', teacherId: 'u4', teacherName: 'Dr. Sarah Johnson', code: 'MATH01', studentCount: 4, examCount: 1 },
  { id: 'c2', name: 'Physics Advanced', subject: 'Physics', description: 'Advanced physics covering mechanics, thermodynamics, and electromagnetism.', teacherId: 'u4', teacherName: 'Dr. Sarah Johnson', code: 'PHYS01', studentCount: 2, examCount: 0 },
  { id: 'c3', name: 'CS Fundamentals', subject: 'Computer Science', description: 'Introduction to programming and computer science concepts.', teacherId: 'u5', teacherName: 'Prof. Michael Chen', code: 'CS001', studentCount: 3, examCount: 2 },
  { id: 'c4', name: 'Data Structures & Algorithms', subject: 'Computer Science', description: 'Advanced data structures and algorithm design.', teacherId: 'u5', teacherName: 'Prof. Michael Chen', code: 'DSA01', studentCount: 2, examCount: 1 },
];

export const mockExams: Exam[] = [
  {
    id: 'e1', title: 'Algebra Midterm', description: 'Covers chapters 1-5: linear equations, quadratic equations, and polynomials.', classId: 'c1', className: 'Mathematics 101', teacherId: 'u4', teacherName: 'Dr. Sarah Johnson', status: 'completed', duration: 60, totalMarks: 100, passMarks: 50,
    questions: [
      { id: 'q1', type: 'mcq', text: 'What is 2+2?', marks: 25, options: ['3', '4', '5', '6'], correctAnswer: 1 },
      { id: 'q2', type: 'short_answer', text: 'Solve: 2x + 4 = 10', marks: 25 },
      { id: 'q3', type: 'mcq', text: 'What is the degree of polynomial x³+2x+1?', marks: 25, options: ['1', '2', '3', '4'], correctAnswer: 2 },
      { id: 'q4', type: 'essay', text: 'Explain the quadratic formula and its applications.', marks: 25 },
    ],
    startDate: '2026-02-15T09:00:00', endDate: '2026-02-15T10:00:00', createdAt: '2026-02-01'
  },
  {
    id: 'e2', title: 'Algebra Final Exam', description: 'Comprehensive final covering all algebra topics from the semester.', classId: 'c1', className: 'Mathematics 101', teacherId: 'u4', teacherName: 'Dr. Sarah Johnson', status: 'published', duration: 120, totalMarks: 200, passMarks: 100,
    questions: [{ id: 'q5', type: 'short_answer', text: 'Test question 1', marks: 200 }],
    startDate: '2026-04-01T09:00:00', endDate: '2026-04-01T11:00:00', createdAt: '2026-03-01'
  },
  {
    id: 'e3', title: 'Programming Fundamentals Test', description: 'Test covering basic programming concepts.', classId: 'c3', className: 'CS Fundamentals', teacherId: 'u5', teacherName: 'Prof. Michael Chen', status: 'completed', duration: 90, totalMarks: 100, passMarks: 50,
    questions: [
      { id: 'q6', type: 'mcq', text: 'What does HTML stand for?', marks: 25, options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Markup Language', 'None'], correctAnswer: 0 },
      { id: 'q7', type: 'short_answer', text: 'Write a function to reverse a string.', marks: 75 },
    ],
    startDate: '2026-02-10T09:00:00', endDate: '2026-02-10T10:30:00', createdAt: '2026-01-25'
  },
  {
    id: 'e4', title: 'Calculus Quiz 1', description: 'Short quiz on limits and derivatives.', classId: 'c1', className: 'Mathematics 101', teacherId: 'u4', teacherName: 'Dr. Sarah Johnson', status: 'published', duration: 30, totalMarks: 50, passMarks: 25,
    questions: [
      { id: 'q8', type: 'mcq', text: 'What is the derivative of x²?', marks: 17, options: ['x', '2x', 'x²', '2'], correctAnswer: 1 },
      { id: 'q9', type: 'mcq', text: 'lim(x→0) sin(x)/x = ?', marks: 17, options: ['0', '∞', '1', 'undefined'], correctAnswer: 2 },
      { id: 'q10', type: 'short_answer', text: 'Find the derivative of f(x) = 3x³ - 2x + 5', marks: 16 },
    ],
    startDate: '2026-03-05T10:00:00', endDate: '2026-03-05T10:30:00', createdAt: '2026-02-20'
  },
  {
    id: 'e5', title: 'Physics Mechanics', description: 'Exam covering Newtonian mechanics.', classId: 'c2', className: 'Physics Advanced', teacherId: 'u4', teacherName: 'Dr. Sarah Johnson', status: 'completed', duration: 90, totalMarks: 100, passMarks: 50,
    questions: [
      { id: 'q11', type: 'mcq', text: 'What is Newton\'s second law?', marks: 50, options: ['F=ma', 'E=mc²', 'PV=nRT', 'F=mv'], correctAnswer: 0 },
      { id: 'q12', type: 'essay', text: 'Describe conservation of energy.', marks: 50 },
    ],
    startDate: '2026-01-20T09:00:00', endDate: '2026-01-20T10:30:00', createdAt: '2026-01-05'
  },
  {
    id: 'e6', title: 'DSA Final Exam', description: 'Final exam on data structures and algorithms.', classId: 'c4', className: 'Data Structures & Algorithms', teacherId: 'u5', teacherName: 'Prof. Michael Chen', status: 'completed', duration: 120, totalMarks: 150, passMarks: 75,
    questions: [
      { id: 'q13', type: 'short_answer', text: 'Explain Big-O notation.', marks: 50 },
      { id: 'q14', type: 'essay', text: 'Implement a binary search tree with insert and search operations.', marks: 100 },
    ],
    startDate: '2026-02-20T09:00:00', endDate: '2026-02-20T11:00:00', createdAt: '2026-02-01'
  },
  {
    id: 'e7', title: 'new exam 2', description: 'heh', classId: 'c1', className: 'Mathematics 101', teacherId: 'u4', teacherName: 'Dr. Sarah Johnson', status: 'published', duration: 60, totalMarks: 100, passMarks: 50,
    questions: [{ id: 'q15', type: 'short_answer', text: 'Test question 1', marks: 100 }],
    createdAt: '2026-03-01'
  },
];

export const mockSubmissions: Submission[] = [
  { id: 's1', examId: 'e1', examTitle: 'Algebra Midterm', studentId: 'u2', studentName: 'Alice Smith', className: 'Mathematics 101', status: 'graded', score: 87, totalMarks: 100, grade: 'A', submittedAt: '2026-02-15T10:00:00', answers: {} },
  { id: 's2', examId: 'e5', examTitle: 'Physics Mechanics', studentId: 'u3', studentName: 'David Brown', className: 'Physics Advanced', status: 'graded', score: 98, totalMarks: 100, grade: 'A+', submittedAt: '2026-01-20T10:30:00', answers: {} },
  { id: 's3', examId: 'e1', examTitle: 'Algebra Midterm', studentId: 'u8', studentName: 'Carol Davis', className: 'Mathematics 101', status: 'graded', score: 58, totalMarks: 100, grade: 'C+', submittedAt: '2026-02-15T10:00:00', answers: {} },
  { id: 's4', examId: 'e3', examTitle: 'Programming Fundamentals Test', studentId: 'u7', studentName: 'Bob Wilson', className: 'CS Fundamentals', status: 'graded', score: 93, totalMarks: 100, grade: 'A+', submittedAt: '2026-02-10T10:30:00', answers: {} },
  { id: 's5', examId: 'e3', examTitle: 'Programming Fundamentals Test', studentId: 'u8', studentName: 'Carol Davis', className: 'CS Fundamentals', status: 'graded', score: 70, totalMarks: 100, grade: 'B', submittedAt: '2026-02-10T10:30:00', answers: {} },
  { id: 's6', examId: 'e4', examTitle: 'Calculus Quiz 1', studentId: 'u8', studentName: 'Carol Davis', className: 'Mathematics 101', status: 'submitted', totalMarks: 50, submittedAt: '2026-03-05T10:30:00', answers: {} },
  { id: 's7', examId: 'e2', examTitle: 'Algebra Final Exam', studentId: 'u2', studentName: 'Alice Smith', className: 'Mathematics 101', status: 'submitted', totalMarks: 200, submittedAt: '2026-04-01T11:00:00', answers: {} },
  { id: 's8', examId: 'e4', examTitle: 'Calculus Quiz 1', studentId: 'u2', studentName: 'Alice Smith', className: 'Mathematics 101', status: 'submitted', totalMarks: 50, submittedAt: '2026-03-05T10:30:00', answers: {} },
];
