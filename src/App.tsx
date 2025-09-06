import React, { useState, useEffect } from 'react';
import { LoginForm } from './components/Auth/LoginForm';
import { RegisterForm } from './components/Auth/RegisterForm';
import { Dashboard } from './components/Dashboard/Dashboard';
import { StudentMarks } from './components/Marks/StudentMarks';
import { CourseDetails } from './components/Courses/CourseDetails';
import { FeeDetails } from './components/Fees/FeeDetails';
import { Layout } from './components/Layout';
import { AuthService } from './services/authService';
import { DataService } from './services/dataService';
import { User } from './types';

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  useEffect(() => {
    // Initialize demo data
    DataService.initializeData();
    
    // Check if user is already logged in
    const user = AuthService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const handleLoginSuccess = () => {
    const user = AuthService.getCurrentUser();
    setCurrentUser(user);
    setCurrentPage('dashboard');
  };

  const handleRegisterSuccess = () => {
    setAuthMode('login');
  };

  if (!currentUser) {
    if (authMode === 'login') {
      return (
        <LoginForm 
          onLoginSuccess={handleLoginSuccess}
          onSwitchToRegister={() => setAuthMode('register')}
        />
      );
    } else {
      return (
        <RegisterForm 
          onRegisterSuccess={handleRegisterSuccess}
          onSwitchToLogin={() => setAuthMode('login')}
        />
      );
    }
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard user={currentUser} onPageChange={setCurrentPage} />;
      case 'marks':
        return <StudentMarks user={currentUser} />;
      case 'courses':
        return <CourseDetails />;
      case 'fees':
        return <FeeDetails user={currentUser} />;
      default:
        return <Dashboard user={currentUser} onPageChange={setCurrentPage} />;
    }
  };

  return (
    <Layout 
      currentPage={currentPage} 
      onPageChange={setCurrentPage} 
      user={currentUser}
    >
      {renderPage()}
    </Layout>
  );
}

export default App;