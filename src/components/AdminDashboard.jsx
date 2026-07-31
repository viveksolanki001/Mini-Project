import React, { useState } from 'react';
import { 
  Users, 
  UserCheck, 
  TrendingUp, 
  DollarSign, 
  UserPlus, 
  Search, 
  CheckCircle,
  XCircle,
  Clock,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export default function AdminDashboard({ data, onAddStudent, onAddAnnouncement }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGrade, setFilterGrade] = useState('All');
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);

  // New Student Form State
  const [newStudent, setNewStudent] = useState({
    name: '',
    grade: '11th Grade',
    section: '11-A',
    parentName: '',
    email: '',
    gpa: '3.80'
  });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.email) return;
    
    onAddStudent({
      ...newStudent,
      id: `STU-${Math.floor(100 + Math.random() * 900)}`,
      status: 'Active',
      attendance: '98%'
    });
    
    setShowAddStudentModal(false);
    setNewStudent({ name: '', grade: '11th Grade', section: '11-A', parentName: '', email: '', gpa: '3.80' });
  };

  const filteredStudents = data.students.filter(stu => {
    const matchesSearch = stu.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          stu.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = filterGrade === 'All' || stu.grade === filterGrade;
    return matchesSearch && matchesGrade;
  });

  return (
    <div className="admin-dashboard-view">
      {/* Friendly Hero Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <h2>Executive Admin Control Dashboard</h2>
          <p className="banner-sub">Empowering our teachers and students at St. Jude International Academy</p>
        </div>
        <div className="banner-actions">
          <button className="btn btn-primary" onClick={() => setShowAddStudentModal(true)}>
            <UserPlus size={18} /> Register New Student
          </button>
        </div>
      </div>

      {/* Metrics Row with Color Borders */}
      <div className="stats-grid">
        <div className="glass-card stat-card card-border-blue">
          <div className="stat-icon" style={{ background: 'var(--color-blue-light)', color: 'var(--color-blue)' }}>
            <Users size={26} />
          </div>
          <div>
            <span className="stat-label">Total Enrolled Students</span>
            <h3 className="stat-val">{data.students.length + 1410}</h3>
            <span className="stat-trend text-green">↑ 4.2% from last term</span>
          </div>
        </div>

        <div className="glass-card stat-card card-border-yellow">
          <div className="stat-icon" style={{ background: 'var(--color-yellow-light)', color: 'var(--color-orange)' }}>
            <UserCheck size={26} />
          </div>
          <div>
            <span className="stat-label">Teaching & Faculty Staff</span>
            <h3 className="stat-val">{data.teachers.length + 80}</h3>
            <span className="stat-trend text-muted">98% Active Status</span>
          </div>
        </div>

        <div className="glass-card stat-card card-border-green">
          <div className="stat-icon" style={{ background: 'var(--color-green-light)', color: 'var(--color-green-dark)' }}>
            <TrendingUp size={26} />
          </div>
          <div>
            <span className="stat-label">Daily Average Attendance</span>
            <h3 className="stat-val">95.8%</h3>
            <span className="stat-trend text-green">↑ 1.1% vs target</span>
          </div>
        </div>

        <div className="glass-card stat-card card-border-pink">
          <div className="stat-icon" style={{ background: 'var(--color-pink-light)', color: 'var(--color-pink)' }}>
            <DollarSign size={26} />
          </div>
          <div>
            <span className="stat-label">Fall Tuition Fees Collected</span>
            <h3 className="stat-val">$348,250</h3>
            <span className="stat-trend text-green">88% Paid</span>
          </div>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="admin-grid-layout">
        {/* Left: Student Directory Table */}
        <div className="glass-card table-card card-border-blue">
          <div className="table-header-row">
            <div>
              <h3>Student Roster & Directory</h3>
              <p className="table-sub">Manage student profiles, GPA, and enrollment records</p>
            </div>
            
            <div className="table-controls">
              <div className="search-pill-box">
                <Search size={16} />
                <input 
                  type="text" 
                  placeholder="Filter student..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <select 
                className="form-select-pill"
                value={filterGrade}
                onChange={(e) => setFilterGrade(e.target.value)}
              >
                <option value="All">All Grades</option>
                <option value="10th Grade">10th Grade</option>
                <option value="11th Grade">11th Grade</option>
                <option value="12th Grade">12th Grade</option>
              </select>
            </div>
          </div>

          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Student Name</th>
                  <th>Grade & Sec</th>
                  <th>Parent / Guardian</th>
                  <th>GPA</th>
                  <th>Attendance</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((stu) => (
                  <tr key={stu.id}>
                    <td><strong>{stu.id}</strong></td>
                    <td>
                      <div className="student-cell">
                        <div className="avatar-squircle">{stu.name.charAt(0)}</div>
                        <div>
                          <strong>{stu.name}</strong>
                          <span className="sub-email">{stu.email}</span>
                        </div>
                      </div>
                    </td>
                    <td>{stu.grade} ({stu.section})</td>
                    <td>{stu.parentName}</td>
                    <td><span className="gpa-pill">{stu.gpa}</span></td>
                    <td>{stu.attendance}</td>
                    <td><span className="badge badge-student">{stu.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Live Attendance Feed & Recent Notice */}
        <div className="right-panel-column">
          {/* Recent Notice */}
          <div className="glass-card panel-card card-border-yellow">
            <div className="panel-head">
              <h3>Latest Notice</h3>
              <ChevronRight size={18} className="text-muted" />
            </div>
            {data.announcements[0] && (
              <div className="notice-box">
                <span className="badge badge-admin">{data.announcements[0].priority}</span>
                <h4>{data.announcements[0].title}</h4>
                <p>{data.announcements[0].content}</p>
                <span className="notice-meta">By {data.announcements[0].author} • {data.announcements[0].date}</span>
              </div>
            )}
          </div>

          {/* Attendance Stream */}
          <div className="glass-card panel-card card-border-pink">
            <div className="panel-head">
              <h3>Today's Attendance Stream</h3>
              <span className="badge badge-student">LIVE</span>
            </div>

            <div className="attendance-feed-list">
              {data.attendanceRecords.slice(0, 5).map((rec) => (
                <div key={rec.studentId} className="att-row-item">
                  <div>
                    <strong>{rec.name}</strong>
                    <span className="att-sub">ID: {rec.studentId}</span>
                  </div>
                  <span className={`badge badge-${rec.status.toLowerCase()}`}>
                    {rec.status === 'Present' && <CheckCircle size={12} />}
                    {rec.status === 'Absent' && <XCircle size={12} />}
                    {rec.status === 'Late' && <Clock size={12} />}
                    {rec.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add Student Modal */}
      {showAddStudentModal && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-head">
              <h3>Register New Student</h3>
              <button className="btn-icon" onClick={() => setShowAddStudentModal(false)}>✕</button>
            </div>
            <form onSubmit={handleAddSubmit} className="modal-body">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input 
                  type="text" 
                  required 
                  className="form-input"
                  placeholder="e.g. Marcus Wright"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Grade</label>
                  <select 
                    className="form-select"
                    value={newStudent.grade}
                    onChange={(e) => setNewStudent({...newStudent, grade: e.target.value})}
                  >
                    <option value="10th Grade">10th Grade</option>
                    <option value="11th Grade">11th Grade</option>
                    <option value="12th Grade">12th Grade</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Section</label>
                  <input 
                    type="text" 
                    className="form-input"
                    value={newStudent.section}
                    onChange={(e) => setNewStudent({...newStudent, section: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Student Email</label>
                <input 
                  type="email" 
                  required 
                  className="form-input"
                  placeholder="student@stjude.edu"
                  value={newStudent.email}
                  onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Parent / Guardian Name</label>
                <input 
                  type="text" 
                  className="form-input"
                  placeholder="Parent Name"
                  value={newStudent.parentName}
                  onChange={(e) => setNewStudent({...newStudent, parentName: e.target.value})}
                />
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddStudentModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Register Student</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .admin-dashboard-view {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .hero-friendly-banner {
          padding: 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: linear-gradient(135deg, rgba(92, 184, 54, 0.08) 0%, rgba(23, 120, 176, 0.08) 100%);
        }

        .banner-sub {
          color: var(--text-muted);
          margin-top: 0.25rem;
          font-size: 0.95rem;
        }

        .stat-label {
          font-size: 0.78rem;
          color: var(--text-muted);
          font-weight: 600;
        }

        .stat-val {
          font-size: 1.65rem;
          font-weight: 800;
          margin: 0.1rem 0;
        }

        .stat-trend {
          font-size: 0.78rem;
          font-weight: 700;
        }

        .text-green { color: var(--color-green-dark); }

        .admin-grid-layout {
          display: grid;
          grid-template-columns: 2.2fr 1fr;
          gap: 1.5rem;
        }

        .table-card {
          padding: 1.5rem;
        }

        .table-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.25rem;
        }

        .table-sub {
          font-size: 0.82rem;
          color: var(--text-muted);
        }

        .table-controls {
          display: flex;
          gap: 0.75rem;
        }

        .search-pill-box {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--bg-tertiary);
          border: 2px solid var(--border-color);
          padding: 0.4rem 0.85rem;
          border-radius: var(--radius-pill);
        }

        .search-pill-box input {
          border: none; outline: none; background: transparent;
          color: var(--text-primary); font-size: 0.88rem;
        }

        .form-select-pill {
          padding: 0.45rem 1rem;
          border-radius: var(--radius-pill);
          border: 2px solid var(--border-color);
          background: var(--bg-tertiary);
          color: var(--text-primary);
          font-family: 'Fredoka', cursive, sans-serif;
          font-size: 0.85rem;
        }

        .student-cell {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .avatar-squircle {
          width: 36px; height: 36px;
          border-radius: var(--radius-sm);
          background: var(--gradient-green);
          color: white;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Fredoka', cursive, sans-serif;
          font-size: 1.1rem;
        }

        .sub-email {
          display: block;
          font-size: 0.72rem;
          color: var(--text-muted);
        }

        .gpa-pill {
          background: var(--color-green-light);
          color: var(--color-green-dark);
          padding: 0.2rem 0.6rem;
          border-radius: var(--radius-pill);
          font-weight: 800;
          font-size: 0.85rem;
        }

        .right-panel-column {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .panel-card {
          padding: 1.25rem;
        }

        .panel-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .notice-box h4 {
          font-size: 1.05rem;
          margin: 0.35rem 0;
        }

        .notice-box p {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .notice-meta {
          font-size: 0.72rem;
          color: var(--text-muted);
        }

        .attendance-feed-list {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .att-row-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.65rem 0.85rem;
          background: var(--bg-tertiary);
          border-radius: var(--radius-md);
        }

        .att-sub {
          display: block;
          font-size: 0.72rem;
          color: var(--text-muted);
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .form-group {
          display: flex; flex-direction: column; gap: 0.35rem; margin-bottom: 1rem;
        }
        .form-label {
          font-family: 'Fredoka', cursive, sans-serif; font-size: 0.85rem; color: var(--text-muted);
        }
        .form-input, .form-select {
          padding: 0.6rem 0.85rem; border-radius: var(--radius-md);
          border: 2px solid var(--border-color); background: var(--bg-tertiary);
          color: var(--text-primary); outline: none;
        }

        .modal-head {
          display: flex; justify-content: space-between; align-items: center;
          padding: 1.25rem; border-bottom: 2px solid var(--border-color);
        }
        .modal-body { padding: 1.25rem; }
        .modal-footer { display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 1.5rem; }

        @media (max-width: 1024px) {
          .admin-grid-layout { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
