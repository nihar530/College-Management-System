import React, { useState } from 'react';
import { Search, BookOpen, Award, TrendingUp, Filter } from 'lucide-react';
import { DataService } from '../../services/dataService';
import { User } from '../../types';

interface StudentMarksProps {
  user: User;
}

export const StudentMarks: React.FC<StudentMarksProps> = ({ user }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedSemester, setSelectedSemester] = useState('');
  
  const students = DataService.getStudents();
  const marks = DataService.getMarks();
  const currentStudent = DataService.getStudentByUserId(user.id);
  
  // Filter marks based on user role
  const filteredMarks = marks.filter(mark => {
    if (user.role === 'student' && currentStudent) {
      return mark.studentId === currentStudent.id;
    }
    
    const student = students.find(s => s.id === mark.studentId);
    if (!student) return false;
    
    const matchesSearch = searchTerm === '' || 
      student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mark.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mark.courseCode.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStudent = selectedStudent === '' || mark.studentId === selectedStudent;
    const matchesSemester = selectedSemester === '' || mark.semester.toString() === selectedSemester;
    
    return matchesSearch && matchesStudent && matchesSemester;
  });

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A': return 'text-green-600 bg-green-100';
      case 'B+': return 'text-blue-600 bg-blue-100';
      case 'B': return 'text-yellow-600 bg-yellow-100';
      case 'C': return 'text-orange-600 bg-orange-100';
      default: return 'text-red-600 bg-red-100';
    }
  };

  const calculateStats = () => {
    if (filteredMarks.length === 0) return { avgMarks: 0, totalCourses: 0, avgGrade: 'N/A' };
    
    const totalMarks = filteredMarks.reduce((sum, mark) => sum + mark.totalMarks, 0);
    const avgMarks = Math.round(totalMarks / filteredMarks.length);
    const totalCourses = filteredMarks.length;
    
    // Calculate average grade
    const gradePoints = { 'A': 4, 'B+': 3.5, 'B': 3, 'C': 2.5, 'D': 2, 'F': 0 };
    const totalGradePoints = filteredMarks.reduce((sum, mark) => sum + (gradePoints[mark.grade as keyof typeof gradePoints] || 0), 0);
    const avgGradePoint = totalGradePoints / filteredMarks.length;
    const avgGrade = avgGradePoint >= 3.8 ? 'A' : avgGradePoint >= 3.3 ? 'B+' : avgGradePoint >= 2.8 ? 'B' : 'C';
    
    return { avgMarks, totalCourses, avgGrade };
  };

  const stats = calculateStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Student Marks</h1>
            <p className="text-gray-600 mt-1">
              {user.role === 'student' ? 'Your academic performance overview' : 'Search and view student marks'}
            </p>
          </div>
          <BookOpen className="w-8 h-8 text-blue-600" />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Average Marks</p>
              <p className="text-2xl font-bold text-gray-900">{stats.avgMarks}/100</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-lg">
              <BookOpen className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Courses</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalCourses}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="bg-yellow-100 p-3 rounded-lg">
              <Award className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Average Grade</p>
              <p className="text-2xl font-bold text-gray-900">{stats.avgGrade}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      {user.role !== 'student' && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="w-5 h-5 text-gray-500" />
            <h3 className="text-lg font-semibold text-gray-900">Search & Filter</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search student or course..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <select
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Students</option>
              {students.map(student => (
                <option key={student.id} value={student.id}>
                  {student.firstName} {student.lastName} ({student.studentId})
                </option>
              ))}
            </select>

            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Semesters</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                <option key={sem} value={sem.toString()}>Semester {sem}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Marks Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            {user.role === 'student' ? 'Your Marks' : 'Student Marks'} ({filteredMarks.length} records)
          </h3>
        </div>

        {filteredMarks.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {user.role !== 'student' && (
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Student
                    </th>
                  )}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Course
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Internal
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    External
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Grade
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Semester
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredMarks.map((mark) => {
                  const student = students.find(s => s.id === mark.studentId);
                  return (
                    <tr key={mark.id} className="hover:bg-gray-50">
                      {user.role !== 'student' && (
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {student?.firstName} {student?.lastName}
                            </div>
                            <div className="text-sm text-gray-500">{student?.studentId}</div>
                          </div>
                        </td>
                      )}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{mark.courseName}</div>
                          <div className="text-sm text-gray-500">{mark.courseCode}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {mark.internalMarks}/40
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {mark.externalMarks}/60
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-bold text-gray-900">{mark.totalMarks}/100</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getGradeColor(mark.grade)}`}>
                          {mark.grade}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        Semester {mark.semester}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No marks found</p>
            <p className="text-gray-400 text-sm mt-1">
              {user.role === 'student' 
                ? 'Your marks will appear here once they are published.' 
                : 'Try adjusting your search criteria.'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};