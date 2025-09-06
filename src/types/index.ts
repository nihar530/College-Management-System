export interface User {
  id: string;
  email: string;
  password: string;
  role: 'student' | 'faculty' | 'admin';
  firstName: string;
  lastName: string;
  createdAt: string;
}

export interface Student {
  id: string;
  userId: string;
  studentId: string;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  year: number;
  semester: number;
  enrollmentDate: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  department: string;
  credits: number;
  semester: number;
  year: number;
  description: string;
  instructor: string;
  schedule: string;
  maxEnrollment: number;
  currentEnrollment: number;
}

export interface Mark {
  id: string;
  studentId: string;
  courseId: string;
  courseName: string;
  courseCode: string;
  internalMarks: number;
  externalMarks: number;
  totalMarks: number;
  grade: string;
  semester: number;
  year: number;
}

export interface Fee {
  id: string;
  studentId: string;
  academicYear: string;
  semester: number;
  totalFee: number;
  paidAmount: number;
  balanceDue: number;
  dueDate: string;
  paymentStatus: 'paid' | 'partial' | 'pending' | 'overdue';
  paymentHistory: PaymentRecord[];
}

export interface PaymentRecord {
  id: string;
  amount: number;
  paymentDate: string;
  method: string;
  transactionId: string;
}