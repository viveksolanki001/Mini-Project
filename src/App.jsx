import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import AdminDashboard from './components/AdminDashboard';
import TeacherDashboard from './components/TeacherDashboard';
import StudentDashboard from './components/StudentDashboard';
import ParentDashboard from './components/ParentDashboard';
import AnnouncementsView from './components/AnnouncementsView';
import AnalyticsView from './components/AnalyticsView';

import { INITIAL_DATA } from './data/mockData';

export default function App() {
  // Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('academia_theme') || 'dark';
  });

  // Active Role State
  const [currentRole, setCurrentRole] = useState(() => {
    return localStorage.getItem('academia_role') || 'admin';
  });

  // Active Sidebar Tab State
  const [activeTab, setActiveTab] = useState('dashboard');

  // Application Persistent Data State
  const [appData, setAppData] = useState(() => {
    const saved = localStorage.getItem('academia_data');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  // Sync theme attribute to :root HTML element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('academia_theme', theme);
  }, [theme]);

  // Sync active role to localStorage
  useEffect(() => {
    localStorage.setItem('academia_role', currentRole);
    setActiveTab('dashboard'); // reset tab on role change
  }, [currentRole]);

  // Save app state to localStorage
  useEffect(() => {
    localStorage.setItem('academia_data', JSON.stringify(appData));
  }, [appData]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // State Handler Methods
  const handleAddStudent = (newStudent) => {
    setAppData(prev => ({
      ...prev,
      students: [newStudent, ...prev.students]
    }));
  };

  const handleUpdateAttendance = (record) => {
    setAppData(prev => {
      const existingIdx = prev.attendanceRecords.findIndex(r => r.studentId === record.studentId && r.date === record.date);
      let updatedRecords = [...prev.attendanceRecords];
      if (existingIdx >= 0) {
        updatedRecords[existingIdx] = record;
      } else {
        updatedRecords.unshift(record);
      }
      return { ...prev, attendanceRecords: updatedRecords };
    });
  };

  const handleAddAssignment = (newAsn) => {
    setAppData(prev => ({
      ...prev,
      assignments: [newAsn, ...prev.assignments]
    }));
  };

  const handleAddAnnouncement = (newNotice) => {
    setAppData(prev => ({
      ...prev,
      announcements: [newNotice, ...prev.announcements]
    }));
  };

  const handlePayInvoice = (invoiceId) => {
    setAppData(prev => ({
      ...prev,
      invoices: prev.invoices.map(inv => inv.id === invoiceId ? { ...inv, status: 'Paid', paymentDate: new Date().toISOString().split('T')[0], transactionId: `TXN-${Math.floor(1000000 + Math.random()*9000000)}` } : inv)
    }));
  };

  const handleResetData = () => {
    if (window.confirm('Reset app data back to default sample state?')) {
      setAppData(INITIAL_DATA);
      localStorage.removeItem('academia_data');
    }
  };

  // Render Dashboard View by Active Role and Tab
  const renderMainView = () => {
    // Shared global views override dashboard tab
    if (activeTab === 'announcements') {
      return (
        <AnnouncementsView 
          announcements={appData.announcements} 
          onAddAnnouncement={handleAddAnnouncement}
          currentRole={currentRole}
        />
      );
    }

    if (activeTab === 'analytics') {
      return <AnalyticsView data={appData} />;
    }

    if (activeTab === 'settings') {
      return (
        <div className="glass-card page-body" style={{ maxWidth: '600px' }}>
          <h2>System Settings & Reset</h2>
          <p className="subtitle" style={{ marginBottom: '1.5rem' }}>Configure application defaults and sample data reset</p>
          <div className="form-group">
            <label className="form-label">School Name</label>
            <input type="text" className="form-input" value={appData.schoolInfo.name} readOnly />
          </div>
          <div className="form-group">
            <label className="form-label">Academic Term</label>
            <input type="text" className="form-input" value={appData.schoolInfo.term} readOnly />
          </div>
          <div style={{ marginTop: '2.5rem' }}>
            <button className="btn btn-secondary" onClick={handleResetData}>
              Reset Sample Demo Data
            </button>
          </div>
        </div>
      );
    }

    // Role Specific Views
    switch (currentRole) {
      case 'admin':
        return (
          <AdminDashboard 
            data={appData} 
            onAddStudent={handleAddStudent} 
            onAddAnnouncement={handleAddAnnouncement} 
          />
        );

      case 'teacher':
        return (
          <TeacherDashboard 
            data={appData} 
            onUpdateAttendance={handleUpdateAttendance} 
            onAddAssignment={handleAddAssignment} 
          />
        );

      case 'student':
        return <StudentDashboard data={appData} />;

      case 'parent':
        return <ParentDashboard data={appData} onPayInvoice={handlePayInvoice} />;

      default:
        return <AdminDashboard data={appData} onAddStudent={handleAddStudent} />;
    }
  };

  return (
    <div className="app-container">
      <div className="main-content">
        <Navbar 
          currentRole={currentRole}
          onRoleChange={setCurrentRole}
          theme={theme}
          onToggleTheme={toggleTheme}
          roles={appData.roles}
          schoolInfo={appData.schoolInfo}
          announcements={appData.announcements}
        />

        <div style={{ display: 'flex', flex: 1 }}>
          <Sidebar 
            activeTab={activeTab} 
            onTabChange={setActiveTab} 
            currentRole={currentRole} 
          />
          <main className="page-body">
            {renderMainView()}
          </main>
        </div>
      </div>
    </div>
  );
}
