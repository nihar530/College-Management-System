import React, { useState } from 'react';
import { DollarSign, Search, Calendar, CreditCard, AlertCircle, CheckCircle, Clock, Filter } from 'lucide-react';
import { DataService } from '../../services/dataService';
import { User } from '../../types';

interface FeeDetailsProps {
  user: User;
}

export const FeeDetails: React.FC<FeeDetailsProps> = ({ user }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  
  const students = DataService.getStudents();
  const fees = DataService.getFees();
  const currentStudent = DataService.getStudentByUserId(user.id);
  
  // Filter fees based on user role
  const filteredFees = fees.filter(fee => {
    if (user.role === 'student' && currentStudent) {
      return fee.studentId === currentStudent.id;
    }
    
    const student = students.find(s => s.id === fee.studentId);
    if (!student) return false;
    
    const matchesSearch = searchTerm === '' || 
      student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = selectedStatus === '' || fee.paymentStatus === selectedStatus;
    const matchesYear = selectedYear === '' || fee.academicYear === selectedYear;
    
    return matchesSearch && matchesStatus && matchesYear;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'partial':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-blue-600" />;
      case 'overdue':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'partial':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
        return 'bg-blue-100 text-blue-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const calculateTotals = () => {
    const totalFees = filteredFees.reduce((sum, fee) => sum + fee.totalFee, 0);
    const totalPaid = filteredFees.reduce((sum, fee) => sum + fee.paidAmount, 0);
    const totalDue = filteredFees.reduce((sum, fee) => sum + fee.balanceDue, 0);
    
    return { totalFees, totalPaid, totalDue };
  };

  const { totalFees, totalPaid, totalDue } = calculateTotals();
  const academicYears = [...new Set(fees.map(fee => fee.academicYear))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Fee Details</h1>
            <p className="text-gray-600 mt-1">
              {user.role === 'student' ? 'Your fee payment history and status' : 'Manage student fee records'}
            </p>
          </div>
          <DollarSign className="w-8 h-8 text-green-600" />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Fees</p>
              <p className="text-2xl font-bold text-gray-900">₹{totalFees.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Amount Paid</p>
              <p className="text-2xl font-bold text-green-600">₹{totalPaid.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="bg-red-100 p-3 rounded-lg">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Outstanding</p>
              <p className="text-2xl font-bold text-red-600">₹{totalDue.toLocaleString()}</p>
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
                placeholder="Search student..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Statuses</option>
              <option value="paid">Paid</option>
              <option value="partial">Partial</option>
              <option value="pending">Pending</option>
              <option value="overdue">Overdue</option>
            </select>

            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Academic Years</option>
              {academicYears.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Fee Records */}
      <div className="space-y-4">
        {filteredFees.map((fee) => {
          const student = students.find(s => s.id === fee.studentId);
          if (!student) return null;

          return (
            <div key={fee.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    {user.role !== 'student' && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {student.firstName} {student.lastName}
                        </h3>
                        <p className="text-sm text-gray-600">{student.studentId} • {student.department}</p>
                      </div>
                    )}
                    {user.role === 'student' && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          Academic Year {fee.academicYear}
                        </h3>
                        <p className="text-sm text-gray-600">Semester {fee.semester}</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(fee.paymentStatus)}
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(fee.paymentStatus)}`}>
                      {fee.paymentStatus.charAt(0).toUpperCase() + fee.paymentStatus.slice(1)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Fee</p>
                    <p className="text-lg font-bold text-gray-900">₹{fee.totalFee.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Paid Amount</p>
                    <p className="text-lg font-bold text-green-600">₹{fee.paidAmount.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Balance Due</p>
                    <p className={`text-lg font-bold ${fee.balanceDue > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      ₹{fee.balanceDue.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Due Date</p>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <p className="text-sm text-gray-900">{new Date(fee.dueDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>

                {fee.paymentHistory.length > 0 && (
                  <div className="pt-4 border-t border-gray-200">
                    <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                      <CreditCard className="w-4 h-4 mr-1" />
                      Payment History
                    </h4>
                    <div className="space-y-2">
                      {fee.paymentHistory.map((payment) => (
                        <div key={payment.id} className="flex justify-between items-center text-sm">
                          <div>
                            <span className="text-gray-900">₹{payment.amount.toLocaleString()}</span>
                            <span className="text-gray-600 ml-2">via {payment.method}</span>
                            <span className="text-gray-500 ml-2">({payment.transactionId})</span>
                          </div>
                          <span className="text-gray-600">
                            {new Date(payment.paymentDate).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredFees.length === 0 && (
        <div className="text-center py-12">
          <DollarSign className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No fee records found</p>
          <p className="text-gray-400 text-sm mt-1">
            {user.role === 'student' 
              ? 'Your fee records will appear here once available.' 
              : 'Try adjusting your search criteria.'
            }
          </p>
        </div>
      )}
    </div>
  );
};