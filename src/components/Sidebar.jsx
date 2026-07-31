import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  UserCheck, 
  Calendar, 
  GraduationCap, 
  FileText, 
  CreditCard, 
  Megaphone, 
  BarChart3, 
  Settings, 
  HelpCircle
} from 'lucide-react';

export default function Sidebar({ activeTab, onTabChange, currentRole }) {
  
  const getNavItems = () => {
    switch (currentRole) {
      case 'admin':
        return [
          { id: 'dashboard', label: 'Admin Overview', icon: LayoutDashboard, color: '#1778b0' },
          { id: 'users', label: 'Student Directory', icon: Users, color: '#5cb836' },
          { id: 'analytics', label: 'School Analytics', icon: BarChart3, color: '#ffc107' },
          { id: 'announcements', label: 'Notice Board', icon: Megaphone, color: '#ef476f' },
          { id: 'fees', label: 'Fee Invoices', icon: CreditCard, color: '#8e44ad' }
        ];

      case 'teacher':
        return [
          { id: 'dashboard', label: 'Teacher Hub', icon: LayoutDashboard, color: '#1778b0' },
          { id: 'attendance', label: 'Class Attendance', icon: UserCheck, color: '#5cb836' },
          { id: 'gradebook', label: 'Gradebook & Exams', icon: GraduationCap, color: '#ffc107' },
          { id: 'assignments', label: 'Assignments', icon: FileText, color: '#ef476f' },
          { id: 'timetable', label: 'Teaching Schedule', icon: Calendar, color: '#8e44ad' },
          { id: 'announcements', label: 'Notice Board', icon: Megaphone, color: '#ef476f' }
        ];

      case 'student':
        return [
          { id: 'dashboard', label: 'Student Portal', icon: LayoutDashboard, color: '#1778b0' },
          { id: 'timetable', label: 'My Timetable', icon: Calendar, color: '#5cb836' },
          { id: 'grades', label: 'My Grades & Report', icon: GraduationCap, color: '#ffc107' },
          { id: 'assignments', label: 'Homework & Labs', icon: FileText, color: '#ef476f' },
          { id: 'announcements', label: 'Announcements', icon: Megaphone, color: '#8e44ad' }
        ];

      case 'parent':
        return [
          { id: 'dashboard', label: 'Parent Portal', icon: LayoutDashboard, color: '#1778b0' },
          { id: 'progress', label: 'Child Progress', icon: BarChart3, color: '#5cb836' },
          { id: 'fees', label: 'Pay Dues & Receipts', icon: CreditCard, color: '#ffc107' },
          { id: 'announcements', label: 'School Notices', icon: Megaphone, color: '#ef476f' }
        ];

      default:
        return [{ id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, color: '#1778b0' }];
    }
  };

  const navItems = getNavItems();

  return (
    <aside className="friendly-sidebar">
      <div className="sidebar-group">
        <div className="group-title">MAIN NAVIGATION</div>
        {navItems.map((item) => {
          const IconComp = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              className={`sidebar-row-btn ${isActive ? 'active' : ''}`}
              onClick={() => onTabChange(item.id)}
            >
              <div 
                className="squircle-icon-badge" 
                style={{ backgroundColor: isActive ? item.color : 'var(--bg-tertiary)', color: isActive ? 'white' : item.color }}
              >
                <IconComp size={18} />
              </div>
              <span className="row-label">{item.label}</span>
            </button>
          );
        })}

        <div className="group-title" style={{ marginTop: '1.5rem' }}>SYSTEM</div>
        <button 
          className={`sidebar-row-btn ${activeTab === 'analytics' ? 'active' : ''}`} 
          onClick={() => onTabChange('analytics')}
        >
          <div className="squircle-icon-badge" style={{ backgroundColor: activeTab === 'analytics' ? '#ffc107' : 'var(--bg-tertiary)', color: activeTab === 'analytics' ? 'white' : '#ffc107' }}>
            <BarChart3 size={18} />
          </div>
          <span className="row-label">Analytics</span>
        </button>

        <button 
          className={`sidebar-row-btn ${activeTab === 'settings' ? 'active' : ''}`} 
          onClick={() => onTabChange('settings')}
        >
          <div className="squircle-icon-badge" style={{ backgroundColor: activeTab === 'settings' ? '#8e44ad' : 'var(--bg-tertiary)', color: activeTab === 'settings' ? 'white' : '#8e44ad' }}>
            <Settings size={18} />
          </div>
          <span className="row-label">Settings</span>
        </button>
      </div>

      <div className="sidebar-bottom-help">
        <div className="friendly-help-card">
          <HelpCircle size={22} className="help-icon" />
          <div className="help-info">
            <strong>Need Assistance?</strong>
            <span>Contact School IT</span>
          </div>
        </div>
      </div>

      <style>{`
        .friendly-sidebar {
          width: 250px;
          background: var(--bg-secondary);
          border-right: 2px solid var(--border-color);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 1.5rem 1rem;
          height: calc(100vh - 90px);
          position: sticky;
          top: 90px;
          flex-shrink: 0;
        }

        .group-title {
          font-family: 'Fredoka', cursive, sans-serif;
          font-size: 0.72rem;
          color: var(--text-muted);
          letter-spacing: 0.05em;
          padding: 0 0.5rem 0.5rem 0.5rem;
        }

        .sidebar-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .sidebar-row-btn {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.55rem 0.75rem;
          border-radius: var(--radius-md);
          border: none;
          background: transparent;
          color: var(--text-secondary);
          font-family: 'Nunito', sans-serif;
          font-size: 0.92rem;
          font-weight: 700;
          cursor: pointer;
          transition: all var(--transition-bounce);
          text-align: left;
        }

        .sidebar-row-btn:hover {
          background: var(--bg-tertiary);
          transform: translateX(4px);
        }

        .sidebar-row-btn.active {
          background: var(--color-blue-light);
          color: var(--color-blue);
        }

        .squircle-icon-badge {
          width: 34px; height: 34px;
          border-radius: var(--radius-sm);
          display: flex; align-items: center; justify-content: center;
          transition: all var(--transition-fast);
        }

        .friendly-help-card {
          display: flex; align-items: center; gap: 0.75rem;
          padding: 0.85rem;
          border-radius: var(--radius-md);
          background: var(--color-green-light);
          border: 2px dashed var(--color-green);
        }

        .help-icon { color: var(--color-green-dark); }
        .help-info { display: flex; flex-direction: column; font-size: 0.8rem; }
        .help-info strong { color: var(--color-green-dark); font-family: 'Fredoka', cursive, sans-serif; }
        .help-info span { color: var(--text-muted); }

        @media (max-width: 768px) {
          .friendly-sidebar { width: 70px; padding: 1rem 0.4rem; }
          .group-title, .row-label, .sidebar-bottom-help { display: none; }
          .sidebar-row-btn { justify-content: center; }
        }
      `}</style>
    </aside>
  );
}
