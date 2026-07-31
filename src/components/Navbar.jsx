import React, { useState } from 'react';
import { 
  GraduationCap, 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  ChevronDown, 
  Shield, 
  UserCheck, 
  BookOpen, 
  Users,
  CheckCircle,
  Phone,
  MapPin,
  Sparkles
} from 'lucide-react';

export default function Navbar({ 
  currentRole, 
  onRoleChange, 
  theme, 
  onToggleTheme, 
  roles, 
  schoolInfo,
  announcements
}) {
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const activeRoleObj = roles.find(r => r.id === currentRole) || roles[0];

  const getRoleIcon = (roleId) => {
    switch (roleId) {
      case 'admin': return <Shield size={16} />;
      case 'teacher': return <UserCheck size={16} />;
      case 'student': return <GraduationCap size={16} />;
      case 'parent': return <Users size={16} />;
      default: return <BookOpen size={16} />;
    }
  };

  return (
    <nav className="glass-card" style={{ borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none', position: 'sticky', top: 0, zIndex: 100 }}>

      {/* Top Utility Contact Bar */}
      <div className="top-utility-bar">
        <div className="utility-left">
          <div className="top-pill-badge yellow-pill">
            <Sparkles size={14} className="text-orange" />
            <span>Admissions Open for Fall 2026</span>
          </div>
          <div className="top-pill-badge blue-subtle-pill">
            <MapPin size={14} />
            <span>Springfield Campus • Pre-K to 12th Grade</span>
          </div>
        </div>

        <div className="utility-right">
          <a href="tel:+13039077135" className="top-phone-link">
            <Phone size={14} />
            <strong>(555) 019-2834</strong>
            <span className="call-now-tag">Call Us Now</span>
          </a>
        </div>
      </div>

      {/* Main Navigation Pill Bar */}
      <header className="main-navbar-container">
        {/* Brand Logo & Name */}
        <div className="brand-logo-group">
          <div className="mascot-logo-bg">
            <GraduationCap size={26} />
          </div>
          <div className="brand-titles">
            <h1 className="brand-heading">ACADEMIA <span className="green-text">PULSE</span></h1>
            <span className="brand-tagline">Friendly School Management</span>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="friendly-search">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search students, classes, notices..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input-pill"
          />
        </div>

        {/* Action Controls & Role Switcher */}
        <div className="navbar-actions">
          {/* Ocean Blue Role Switcher Pill */}
          <div className="role-switcher-container">
            <button 
              className="role-pill-main-btn"
              onClick={() => setShowRoleDropdown(!showRoleDropdown)}
            >
              <span className="role-active-badge">
                {getRoleIcon(activeRoleObj.id)}
                {activeRoleObj.label}
              </span>
              <ChevronDown size={14} className={`arrow-icon ${showRoleDropdown ? 'open' : ''}`} />
            </button>

            {showRoleDropdown && (
              <div className="role-dropdown-card">
                <div className="dropdown-label">Switch Active Perspective:</div>
                {roles.map(role => (
                  <button
                    key={role.id}
                    className={`role-option-row ${role.id === currentRole ? 'selected' : ''}`}
                    onClick={() => {
                      onRoleChange(role.id);
                      setShowRoleDropdown(false);
                    }}
                  >
                    <div className="role-icon-circle">
                      {getRoleIcon(role.id)}
                    </div>
                    <div className="role-text-meta">
                      <strong>{role.label}</strong>
                      <span>{role.name}</span>
                    </div>
                    {role.id === currentRole && <CheckCircle size={16} className="text-green" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme Switcher */}
          <button 
            className="btn-icon theme-btn"
            onClick={onToggleTheme}
            title="Toggle Light/Dark Theme"
          >
            {theme === 'dark' ? <Sun size={20} className="text-yellow" /> : <Moon size={20} className="text-blue" />}
          </button>

          {/* Notifications */}
          <div className="notif-wrapper">
            <button 
              className="btn-icon notif-btn"
              onClick={() => setShowNotifs(!showNotifs)}
            >
              <Bell size={20} />
              <span className="notif-badge-pill">{announcements.length}</span>
            </button>

            {showNotifs && (
              <div className="notif-dropdown-card">
                <div className="notif-head">
                  <h3>Notice Alerts</h3>
                  <span className="count-pill">{announcements.length} New</span>
                </div>
                <div className="notif-scroll">
                  {announcements.map((ann) => (
                    <div key={ann.id} className="notif-row">
                      <strong>{ann.title}</strong>
                      <p>{ann.content}</p>
                      <span className="notif-date">{ann.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Active User Avatar */}
          <div className="user-pill-profile">
            <div className="user-avatar-circle">
              {activeRoleObj.name.charAt(0)}
            </div>
            <div className="user-text">
              <strong className="user-fullname">{activeRoleObj.name}</strong>
              <span className="user-title">{activeRoleObj.title}</span>
            </div>
          </div>
        </div>
      </header>

      <style>{`
        .navbar-wrapper {
          position: sticky;
          top: 0;
          z-index: 100;
          background: var(--bg-glass);
          backdrop-filter: blur(12px);
          border-bottom: 2px solid var(--border-color);
        }

        .top-utility-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.35rem 2rem;
          background: var(--bg-tertiary);
          border-bottom: 1px solid var(--border-color);
          font-size: 0.78rem;
        }

        .utility-left {
          display: flex;
          gap: 0.75rem;
        }

        .top-pill-badge {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.2rem 0.75rem;
          border-radius: var(--radius-pill);
          font-weight: 700;
          font-family: 'Fredoka', cursive, sans-serif;
        }

        .yellow-pill {
          background: var(--color-yellow-light);
          color: var(--color-orange);
          border: 1px solid rgba(255, 193, 7, 0.4);
        }

        .blue-subtle-pill {
          background: var(--color-blue-light);
          color: var(--color-blue);
          border: 1px solid rgba(23, 120, 176, 0.3);
        }

        .top-phone-link {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          color: var(--text-primary);
          text-decoration: none;
          font-weight: 700;
        }

        .call-now-tag {
          background: var(--color-green);
          color: white;
          padding: 0.15rem 0.6rem;
          border-radius: var(--radius-pill);
          font-size: 0.7rem;
          font-family: 'Fredoka', cursive, sans-serif;
        }

        .main-navbar-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 2rem;
        }

        .brand-logo-group {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .mascot-logo-bg {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-md);
          background: var(--gradient-green);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(92, 184, 54, 0.3);
        }

        .brand-heading {
          font-size: 1.35rem;
          line-height: 1.1;
          color: var(--color-blue);
        }

        .green-text {
          color: var(--color-green);
        }

        .brand-tagline {
          font-size: 0.72rem;
          color: var(--text-muted);
          font-weight: 600;
        }

        .friendly-search {
          position: relative;
          width: 340px;
        }

        .search-icon {
          position: absolute;
          left: 0.9rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }

        .search-input-pill {
          width: 100%;
          padding: 0.55rem 1rem 0.55rem 2.6rem;
          border-radius: var(--radius-pill);
          border: 2px solid var(--border-color);
          background: var(--bg-tertiary);
          color: var(--text-primary);
          font-size: 0.88rem;
          outline: none;
          transition: all var(--transition-fast);
        }

        .search-input-pill:focus {
          border-color: var(--color-blue);
          background: var(--bg-secondary);
          box-shadow: 0 0 0 4px rgba(23, 120, 176, 0.15);
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .role-switcher-container {
          position: relative;
        }

        .role-pill-main-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--color-blue);
          color: white;
          border: none;
          padding: 0.45rem 1rem;
          border-radius: var(--radius-pill);
          cursor: pointer;
          font-family: 'Fredoka', cursive, sans-serif;
          box-shadow: 0 4px 10px rgba(23, 120, 176, 0.25);
          transition: transform var(--transition-bounce);
        }

        .role-pill-main-btn:hover {
          transform: translateY(-2px);
          background: var(--color-blue-dark);
        }

        .role-active-badge {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.88rem;
          font-weight: 600;
        }

        .arrow-icon {
          transition: transform var(--transition-fast);
        }
        .arrow-icon.open { transform: rotate(180deg); }

        .role-dropdown-card {
          position: absolute;
          top: calc(100% + 0.6rem);
          right: 0;
          width: 250px;
          background: var(--bg-secondary);
          border: 3px solid var(--color-blue);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          padding: 0.6rem;
          animation: popIn 0.2s ease;
        }

        .dropdown-label {
          font-size: 0.7rem;
          font-family: 'Fredoka', cursive, sans-serif;
          color: var(--text-muted);
          text-transform: uppercase;
          margin-bottom: 0.4rem;
        }

        .role-option-row {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          width: 100%;
          padding: 0.5rem;
          border-radius: var(--radius-sm);
          border: none;
          background: transparent;
          color: var(--text-primary);
          cursor: pointer;
          text-align: left;
        }

        .role-option-row:hover, .role-option-row.selected {
          background: var(--color-blue-light);
        }

        .role-icon-circle {
          width: 30px; height: 30px;
          border-radius: var(--radius-pill);
          background: var(--gradient-green);
          color: white;
          display: flex; align-items: center; justify-content: center;
        }

        .role-text-meta {
          flex: 1;
          display: flex; flex-direction: column;
          font-size: 0.82rem;
        }
        .role-text-meta span { font-size: 0.72rem; color: var(--text-muted); }

        .notif-wrapper { position: relative; }
        .notif-badge-pill {
          position: absolute; top: -3px; right: -3px;
          background: var(--color-pink);
          color: white;
          font-size: 0.65rem; font-family: 'Fredoka', cursive, sans-serif;
          width: 18px; height: 18px;
          border-radius: var(--radius-pill);
          display: flex; align-items: center; justify-content: center;
        }

        .notif-dropdown-card {
          position: absolute; top: calc(100% + 0.6rem); right: 0;
          width: 320px;
          background: var(--bg-secondary);
          border: 3px solid var(--color-green);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          padding: 1rem;
        }

        .notif-head {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 0.75rem;
        }
        .count-pill {
          background: var(--color-green-light); color: var(--color-green-dark);
          padding: 0.15rem 0.6rem; border-radius: var(--radius-pill);
          font-size: 0.75rem; font-family: 'Fredoka', cursive, sans-serif;
        }

        .notif-row {
          padding: 0.5rem 0;
          border-bottom: 1px solid var(--border-color);
          font-size: 0.82rem;
        }
        .notif-date { font-size: 0.7rem; color: var(--text-muted); }

        .user-pill-profile {
          display: flex; align-items: center; gap: 0.65rem;
          padding-left: 0.75rem;
          border-left: 2px solid var(--border-color);
        }

        .user-avatar-circle {
          width: 38px; height: 38px;
          border-radius: var(--radius-pill);
          background: var(--gradient-amber);
          color: white;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Fredoka', cursive, sans-serif;
          font-size: 1.1rem;
          box-shadow: 0 3px 8px rgba(255, 193, 7, 0.4);
        }

        .user-text { display: flex; flex-direction: column; }
        .user-fullname { font-size: 0.88rem; line-height: 1.1; }
        .user-title { font-size: 0.72rem; color: var(--text-muted); }

        .text-orange { color: var(--color-orange); }
        .text-yellow { color: var(--color-yellow); }
        .text-blue { color: var(--color-blue); }
        .text-green { color: var(--color-green); }

        @media (max-width: 900px) {
          .top-utility-bar { display: none; }
          .friendly-search { display: none; }
        }
      `}</style>
    </nav>
  );
}
