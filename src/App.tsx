import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import { StudentSidebar, AdminSidebar, TopBar } from './components/Layout';
import { StudentDashboard } from './pages/StudentDashboard';
import { MyExams } from './pages/MyExams';
import { StudentResults, MyClasses } from './pages/StudentOtherPages';
import { AdminDashboard, AdminUsers, AdminExams, AdminResults, AdminReports } from './pages/AdminPages';
import { AdminApiDocs, AdminProfile } from './pages/AdminApiProfile';

const StudentPortal: React.FC = () => {
  const [tab, setTab] = useState('dashboard');

  const tabLabels: Record<string, string> = {
    dashboard: 'Student Portal',
    exams: 'My Exams',
    results: 'Results',
    classes: 'My Classes',
  };

  const renderContent = () => {
    if (tab === 'exams') return <MyExams />;
    if (tab === 'results') return <StudentResults />;
    if (tab === 'classes') return <MyClasses />;
    return <StudentDashboard onTabChange={setTab} />;
  };

  // Check if taking exam (full screen)
  const isFullScreen = tab === 'exams';

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: "'DM Sans', sans-serif" }}>
      <StudentSidebar activeTab={tab} onTabChange={setTab} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopBar breadcrumb={tabLabels[tab] || ''} portalName="Student Portal" />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

const AdminPortal: React.FC = () => {
  const [tab, setTab] = useState('dashboard');

  const tabLabels: Record<string, string> = {
    dashboard: 'Admin Portal',
    users: 'User Management',
    exams: 'Exam Management',
    results: 'All Results',
    reports: 'Analytics & Reports',
    api: 'API Documentation',
    profile: 'Admin Profile',
  };

  const renderContent = () => {
    if (tab === 'users') return <AdminUsers />;
    if (tab === 'exams') return <AdminExams />;
    if (tab === 'results') return <AdminResults />;
    if (tab === 'reports') return <AdminReports />;
    if (tab === 'api') return <AdminApiDocs />;
    if (tab === 'profile') return <AdminProfile />;
    return <AdminDashboard onTabChange={setTab} />;
  };

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: "'DM Sans', sans-serif" }}>
      <AdminSidebar activeTab={tab} onTabChange={setTab} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopBar breadcrumb={tabLabels[tab] || ''} portalName="Admin Portal" />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

const TeacherPortal: React.FC = () => {
  // Teachers see admin-like portal with their own data
  return <AdminPortal />;
};

const AppContent: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const [showRegister, setShowRegister] = useState(false);

  if (!isAuthenticated) {
    if (showRegister) return <RegisterPage onSwitch={() => setShowRegister(false)} />;
    return <LoginPage onSwitch={() => setShowRegister(true)} />;
  }

  if (user?.role === 'admin') return <AdminPortal />;
  if (user?.role === 'teacher') return <TeacherPortal />;
  return <StudentPortal />;
};

const App: React.FC = () => (
  <AuthProvider>
    <AppContent />
  </AuthProvider>
);

export default App;
