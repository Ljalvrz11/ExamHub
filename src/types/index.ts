export type Role = 'student' | 'teacher' | 'admin';
export type ExamStatus = 'draft' | 'published' | 'completed';
export type SubmissionStatus = 'submitted' | 'graded';
export type QuestionType = 'mcq' | 'short_answer' | 'essay';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  department?: string;
  phone?: string;
  bio?: string;
  joinedAt: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  text: string;
  marks: number;
  options?: string[];
  correctAnswer?: string | number;
}

export interface Exam {
  id: string;
  title: string;
  description: string;
  classId: string;
  className: string;
  teacherId: string;
  teacherName: string;
  status: ExamStatus;
  duration: number;
  totalMarks: number;
  passMarks: number;
  questions: Question[];
  startDate?: string;
  endDate?: string;
  createdAt: string;
}

export interface Submission {
  id: string;
  examId: string;
  examTitle: string;
  studentId: string;
  studentName: string;
  className: string;
  status: SubmissionStatus;
  score?: number;
  totalMarks: number;
  grade?: string;
  submittedAt: string;
  answers: Record<string, string>;
}

export interface Class {
  id: string;
  name: string;
  subject: string;
  description: string;
  teacherId: string;
  teacherName: string;
  code: string;
  studentCount: number;
  examCount: number;
}
