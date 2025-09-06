import React from 'react';
import { BarChart3, BookOpen, Users, DollarSign, TrendingUp, Award, Calendar, FileText } from 'lucide-react';
import { User } from '../../types';
import { DataService } from '../../services/dataService';

interface DashboardProps {
  user: User;
  onPageChange: (page: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onPageChange }) => {
  const students = DataService.getStudents();
  const courses = DataService.getCourses();
  const marks = DataService.getMarks();
  const fees = DataService.getFees();
  
  const currentStudent = DataService.getStudentByUserId(user.id);
  const studentMarks = currentStudent ? DataService.getMarksByStudentId(currentStudent.id) : [];
  const studentFees = currentStudent ? DataService.getFeesByStudentId(currentStudent.id) : [];
  
  const totalFeesPaid = fees.reduce((sum, fee) => sum + fee.paidAmount, 0);
  const totalFeesOutstanding = fees.reduce((sum, fee) => sum + fee.balanceDue, 0);

  const statsCards = [
    {
      title: 'Total Students',
      value: students.length.toString(),
      icon: Users,
      color: 'bg-blue-500',
      onClick: () => onPageChange('marks')
    },
    {
      title: 'Available Courses',
      value: courses.length.toString(),
      icon: BookOpen,
      color: 'bg-green-500',
      onClick: () => onPageChange('courses')
    },
    {
      title: 'Total Fees Collected',
      value: `₹${totalFeesPaid.toLocaleString()}`,
      icon: DollarSign,
      color: 'bg-yellow-500',
      onClick: () => onPageChange('fees')
    },
    {
      title: 'Outstanding Fees',
      value: `₹${totalFeesOutstanding.toLocaleString()}`,
      icon: TrendingUp,
      color: 'bg-red-500',
      onClick: () => onPageChange('fees')
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Welcome back, {user.firstName}! Here's what's happening in the system today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              onClick={card.onClick}
              className="bg-white rounded-lg shadow-sm p-6 cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="flex items-center">
                <div className={`${card.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{card.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Student-specific section */}
      {user.role === 'student' && currentStudent && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Marks */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Recent Marks</h3>
              <Award className="w-5 h-5 text-gray-400" />
            </div>
            {studentMarks.length > 0 ? (
              <div className="space-y-3">
                {studentMarks.slice(0, 3).map((mark) => (
                  <div key={mark.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{mark.courseName}</p>
                      <p className="text-sm text-gray-600">{mark.courseCode}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">{mark.totalMarks}/100</p>
                      <p className={`text-sm font-medium ${
                        mark.grade === 'A' ? 'text-green-600' : 
                        mark.grade === 'B+' ? 'text-blue-600' : 'text-yellow-600'
                      }`}>
                        Grade: {mark.grade}
                      </p>
                    </div>
                  </div>
                ))}
                <button
                  onClick={() => onPageChange('marks')}
                  className="w-full text-blue-600 hover:text-blue-700 font-medium text-sm py-2"
                >
                  View All Marks →
                </button>
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No marks available</p>
            )}
          </div>

          {/* Fee Status */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Fee Status</h3>
              <Calendar className="w-5 h-5 text-gray-400" />
            </div>
            {studentFees.length > 0 ? (
              <div className="space-y-3">
                {studentFees.slice(0, 3).map((fee) => (
                  <div key={fee.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <p className="font-medium text-gray-900">
                        Semester {fee.semester} - {fee.academicYear}
                      </p>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        fee.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                        fee.paymentStatus === 'partial' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {fee.paymentStatus.charAt(0).toUpperCase() + fee.paymentStatus.slice(1)}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600">
                      <p>Total: ₹{fee.totalFee.toLocaleString()}</p>
                      <p>Paid: ₹{fee.paidAmount.toLocaleString()}</p>
                      {fee.balanceDue > 0 && (
                        <p className="text-red-600 font-medium">Due: ₹{fee.balanceDue.toLocaleString()}</p>
                      )}
                    </div>
                  </div>
                ))}
                <button
                  onClick={() => onPageChange('fees')}
                  className="w-full text-blue-600 hover:text-blue-700 font-medium text-sm py-2"
                >
                  View All Fees →
                </button>
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No fee records available</p>
            )}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => onPageChange('marks')}
            className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <BookOpen className="w-6 h-6 text-blue-600" />
            <div className="text-left">
              <p className="font-medium text-gray-900">View Student Marks</p>
              <p className="text-sm text-gray-600">Search and view academic performance</p>
            </div>
          </button>

          <button
            onClick={() => onPageChange('courses')}
            className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <FileText className="w-6 h-6 text-green-600" />
            <div className="text-left">
              <p className="font-medium text-gray-900">Browse Courses</p>
              <p className="text-sm text-gray-600">Explore available courses</p>
            </div>
          </button>

          <button
            onClick={() => onPageChange('fees')}
            className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <DollarSign className="w-6 h-6 text-yellow-600" />
            <div className="text-left">
              <p className="font-medium text-gray-900">Check Fee Status</p>
              <p className="text-sm text-gray-600">View payment history and dues</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};