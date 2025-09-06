import { Student, Course, Mark, Fee } from '../types';

const STUDENTS_KEY = 'cmis_students';
const COURSES_KEY = 'cmis_courses';
const MARKS_KEY = 'cmis_marks';
const FEES_KEY = 'cmis_fees';

export class DataService {
  static initializeData(): void {
    if (!localStorage.getItem(STUDENTS_KEY)) {
      this.initializeStudents();
    }
    if (!localStorage.getItem(COURSES_KEY)) {
      this.initializeCourses();
    }
    if (!localStorage.getItem(MARKS_KEY)) {
      this.initializeMarks();
    }
    if (!localStorage.getItem(FEES_KEY)) {
      this.initializeFees();
    }
  }

  static initializeStudents(): void {
    const students: Student[] = [
      {
        id: '1',
        userId: '1',
        studentId: 'CS2021001',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@student.edu',
        department: 'Computer Science',
        year: 3,
        semester: 5,
        enrollmentDate: '2021-08-15'
      },
      {
        id: '2',
        userId: '2',
        studentId: 'EC2021002',
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@student.edu',
        department: 'Electronics',
        year: 2,
        semester: 4,
        enrollmentDate: '2022-08-15'
      },
      {
        id: '3',
        userId: '3',
        studentId: 'ME2021003',
        firstName: 'Bob',
        lastName: 'Johnson',
        email: 'bob.johnson@student.edu',
        department: 'Mechanical',
        year: 1,
        semester: 2,
        enrollmentDate: '2023-08-15'
      }
    ];
    localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
  }

  static initializeCourses(): void {
    const courses: Course[] = [
      {
        id: '1',
        code: 'CS301',
        name: 'Database Management Systems',
        department: 'Computer Science',
        credits: 4,
        semester: 5,
        year: 3,
        description: 'Introduction to database concepts, design, and implementation.',
        instructor: 'Dr. Sarah Wilson',
        schedule: 'Mon, Wed, Fri - 10:00 AM',
        maxEnrollment: 60,
        currentEnrollment: 45
      },
      {
        id: '2',
        code: 'CS302',
        name: 'Software Engineering',
        department: 'Computer Science',
        credits: 4,
        semester: 5,
        year: 3,
        description: 'Principles and practices of software development lifecycle.',
        instructor: 'Prof. Michael Brown',
        schedule: 'Tue, Thu - 2:00 PM',
        maxEnrollment: 50,
        currentEnrollment: 38
      },
      {
        id: '3',
        code: 'EC201',
        name: 'Digital Electronics',
        department: 'Electronics',
        credits: 3,
        semester: 4,
        year: 2,
        description: 'Digital circuits, logic gates, and sequential systems.',
        instructor: 'Dr. Lisa Anderson',
        schedule: 'Mon, Wed - 11:00 AM',
        maxEnrollment: 40,
        currentEnrollment: 32
      },
      {
        id: '4',
        code: 'ME101',
        name: 'Engineering Mechanics',
        department: 'Mechanical',
        credits: 4,
        semester: 2,
        year: 1,
        description: 'Statics and dynamics in engineering applications.',
        instructor: 'Prof. David Miller',
        schedule: 'Mon, Wed, Fri - 9:00 AM',
        maxEnrollment: 70,
        currentEnrollment: 55
      }
    ];
    localStorage.setItem(COURSES_KEY, JSON.stringify(courses));
  }

  static initializeMarks(): void {
    const marks: Mark[] = [
      {
        id: '1',
        studentId: '1',
        courseId: '1',
        courseName: 'Database Management Systems',
        courseCode: 'CS301',
        internalMarks: 38,
        externalMarks: 72,
        totalMarks: 110,
        grade: 'A',
        semester: 5,
        year: 3
      },
      {
        id: '2',
        studentId: '1',
        courseId: '2',
        courseName: 'Software Engineering',
        courseCode: 'CS302',
        internalMarks: 35,
        externalMarks: 68,
        totalMarks: 103,
        grade: 'A',
        semester: 5,
        year: 3
      },
      {
        id: '3',
        studentId: '2',
        courseId: '3',
        courseName: 'Digital Electronics',
        courseCode: 'EC201',
        internalMarks: 32,
        externalMarks: 65,
        totalMarks: 97,
        grade: 'B+',
        semester: 4,
        year: 2
      }
    ];
    localStorage.setItem(MARKS_KEY, JSON.stringify(marks));
  }

  static initializeFees(): void {
    const fees: Fee[] = [
      {
        id: '1',
        studentId: '1',
        academicYear: '2023-24',
        semester: 5,
        totalFee: 25000,
        paidAmount: 25000,
        balanceDue: 0,
        dueDate: '2024-01-15',
        paymentStatus: 'paid',
        paymentHistory: [
          {
            id: '1',
            amount: 25000,
            paymentDate: '2023-12-20',
            method: 'Bank Transfer',
            transactionId: 'TXN123456'
          }
        ]
      },
      {
        id: '2',
        studentId: '2',
        academicYear: '2023-24',
        semester: 4,
        totalFee: 22000,
        paidAmount: 15000,
        balanceDue: 7000,
        dueDate: '2024-02-15',
        paymentStatus: 'partial',
        paymentHistory: [
          {
            id: '2',
            amount: 15000,
            paymentDate: '2023-11-15',
            method: 'Cash',
            transactionId: 'CASH789'
          }
        ]
      },
      {
        id: '3',
        studentId: '3',
        academicYear: '2023-24',
        semester: 2,
        totalFee: 20000,
        paidAmount: 0,
        balanceDue: 20000,
        dueDate: '2024-01-31',
        paymentStatus: 'overdue',
        paymentHistory: []
      }
    ];
    localStorage.setItem(FEES_KEY, JSON.stringify(fees));
  }

  static getStudents(): Student[] {
    const students = localStorage.getItem(STUDENTS_KEY);
    return students ? JSON.parse(students) : [];
  }

  static getCourses(): Course[] {
    const courses = localStorage.getItem(COURSES_KEY);
    return courses ? JSON.parse(courses) : [];
  }

  static getMarks(): Mark[] {
    const marks = localStorage.getItem(MARKS_KEY);
    return marks ? JSON.parse(marks) : [];
  }

  static getFees(): Fee[] {
    const fees = localStorage.getItem(FEES_KEY);
    return fees ? JSON.parse(fees) : [];
  }

  static getMarksByStudentId(studentId: string): Mark[] {
    return this.getMarks().filter(mark => mark.studentId === studentId);
  }

  static getFeesByStudentId(studentId: string): Fee[] {
    return this.getFees().filter(fee => fee.studentId === studentId);
  }

  static getStudentByUserId(userId: string): Student | null {
    const students = this.getStudents();
    return students.find(student => student.userId === userId) || null;
  }
}