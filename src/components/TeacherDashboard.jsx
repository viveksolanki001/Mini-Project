import React, { useState } from 'react';
import { 
  UserCheck, 
  GraduationCap, 
  FilePlus, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Save
} from 'lucide-react';

export default function TeacherDashboard({ 
  data, 
  onUpdateAttendance, 
  onAddAssignment 
}) {
  const [selectedClass, setSelectedClass] = useState('11-A');
  const [activeSubTab, setActiveSubTab] = useState('attendance');

  const [attendanceState, setAttendanceState] = useState(
    data.attendanceRecords.reduce((acc, curr) => {
      acc[curr.studentId] = curr.status;
      return acc;
    }, {})
  );

  const [newAsn, setNewAsn] = useState({
    course: 'AP Physics C',
    title: '',
    dueDate: '',
    totalMarks: 100
  });

  const handleStatusToggle = (stuId, status) => {
    setAttendanceState(prev => ({
      ...prev,
      [stuId]: status
    }));
  };

  const handleSaveAttendance = () => {
    Object.entries(attendanceState).forEach(([studentId, status]) => {
      const student = data.students.find(s => s.id === studentId);
      if (student) {
        onUpdateAttendance({
          studentId,
          name: student.name,
          status,
          date: new Date().toISOString().split('T')[0]
        });
      }
    });
    alert('Attendance register updated successfully!');
  };

  const handleAssignmentSubmit = (e) => {
    e.preventDefault();
    if (!newAsn.title || !newAsn.dueDate) return;

    onAddAssignment({
      ...newAsn,
      id: `ASN-${Math.floor(10 + Math.random() * 90)}`,
      submitted: false,
      grade: '-',
      status: 'Pending'
    });

    setNewAsn({ course: 'AP Physics C', title: '', dueDate: '', totalMarks: 100 });
    alert('New Assignment published to Student Portal!');
  };

  return (
    <div className="teacher-dashboard-view">
      <div className="glass-card hero-friendly-banner card-border-blue">
        <div className="hero-content">
          <h2>Teacher Command Center</h2>
          <p className="banner-sub">Managing Class Roster, Gradebooks, and Homework Assignments</p>
        </div>
        
        <div className="subtab-pill-bar">
          <button 
            className={`subtab-btn ${activeSubTab === 'attendance' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('attendance')}
          >
            <UserCheck size={16} /> Live Attendance
          </button>
          <button 
            className={`subtab-btn ${activeSubTab === 'gradebook' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('gradebook')}
          >
            <GraduationCap size={16} /> Gradebook
          </button>
          <button 
            className={`subtab-btn ${activeSubTab === 'assignments' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('assignments')}
          >
            <FilePlus size={16} /> Create Assignment
          </button>
        </div>
      </div>

      {activeSubTab === 'attendance' && (
        <div className="glass-card section-card card-border-green">
          <div className="section-head-row">
            <div>
              <h3>Interactive Class Attendance Logger</h3>
              <p className="subtext">Mark student attendance for ({new Date().toLocaleDateString()})</p>
            </div>
            
            <div className="head-actions">
              <select 
                className="form-select-pill"
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
              >
                <option value="11-A">Class 11-A (Physics)</option>
                <option value="11-B">Class 11-B (Physics Lab)</option>
                <option value="12-A">Class 12-A (Advanced Physics)</option>
              </select>

              <button className="btn btn-primary" onClick={handleSaveAttendance}>
                <Save size={16} /> Save Register
              </button>
            </div>
          </div>

          <div className="attendance-grid">
            {data.students.map((stu) => {
              const currentStatus = attendanceState[stu.id] || 'Present';
              return (
                <div key={stu.id} className="glass-card att-student-card">
                  <div className="stu-profile-group">
                    <div className="stu-squircle">{stu.name.charAt(0)}</div>
                    <div>
                      <h4 className="stu-name">{stu.name}</h4>
                      <span className="stu-id">ID: {stu.id} • Sec {stu.section}</span>
                    </div>
                  </div>

                  <div className="status-buttons-row">
                    <button 
                      className={`status-btn present ${currentStatus === 'Present' ? 'selected' : ''}`}
                      onClick={() => handleStatusToggle(stu.id, 'Present')}
                    >
                      <CheckCircle2 size={16} /> Present
                    </button>
                    <button 
                      className={`status-btn late ${currentStatus === 'Late' ? 'selected' : ''}`}
                      onClick={() => handleStatusToggle(stu.id, 'Late')}
                    >
                      <Clock size={16} /> Late
                    </button>
                    <button 
                      className={`status-btn absent ${currentStatus === 'Absent' ? 'selected' : ''}`}
                      onClick={() => handleStatusToggle(stu.id, 'Absent')}
                    >
                      <XCircle size={16} /> Absent
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeSubTab === 'gradebook' && (
        <div className="glass-card section-card card-border-yellow">
          <div className="section-head-row">
            <div>
              <h3>Subject Gradebook & Score Entries</h3>
              <p className="subtext">Course: AP Physics C (Fall 2026)</p>
            </div>
          </div>

          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Term 1 (30%)</th>
                  <th>Term 2 (30%)</th>
                  <th>Final Exam (40%)</th>
                  <th>Overall Score</th>
                  <th>Grade</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {data.studentGrades.map((g, idx) => {
                  const overall = Math.round((g.term1 * 0.3) + (g.term2 * 0.3) + (g.finalExam * 0.4));
                  return (
                    <tr key={idx}>
                      <td><strong>{g.subject} (Sophia Martinez)</strong></td>
                      <td><input type="number" className="score-input-pill" defaultValue={g.term1} /></td>
                      <td><input type="number" className="score-input-pill" defaultValue={g.term2} /></td>
                      <td><input type="number" className="score-input-pill" defaultValue={g.finalExam} /></td>
                      <td><strong>{overall}%</strong></td>
                      <td><span className="gpa-pill">{g.gradeLetter}</span></td>
                      <td>
                        <button className="btn btn-secondary btn-sm" onClick={() => alert('Grade updated!')}>
                          Update
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSubTab === 'assignments' && (
        <div className="glass-card section-card card-border-pink max-w-600">
          <div className="section-head-row">
            <div>
              <h3>Publish New Assignment</h3>
              <p className="subtext">Homework will be visible in student portals immediately</p>
            </div>
          </div>

          <form onSubmit={handleAssignmentSubmit} className="asn-form">
            <div className="form-group">
              <label className="form-label">Course</label>
              <select 
                className="form-select"
                value={newAsn.course}
                onChange={(e) => setNewAsn({...newAsn, course: e.target.value})}
              >
                <option value="AP Physics C">AP Physics C</option>
                <option value="Advanced Calculus">Advanced Calculus</option>
                <option value="Data Structures & AI">Data Structures & AI</option>
                <option value="AP World Literature">AP World Literature</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Assignment Title</label>
              <input 
                type="text" 
                required 
                className="form-input"
                placeholder="e.g. Lab Report 3: Momentum Conservation"
                value={newAsn.title}
                onChange={(e) => setNewAsn({...newAsn, title: e.target.value})}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Due Date</label>
                <input 
                  type="date" 
                  required 
                  className="form-input"
                  value={newAsn.dueDate}
                  onChange={(e) => setNewAsn({...newAsn, dueDate: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Total Points</label>
                <input 
                  type="number" 
                  className="form-input"
                  value={newAsn.totalMarks}
                  onChange={(e) => setNewAsn({...newAsn, totalMarks: Number(e.target.value)})}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-full">
              <FilePlus size={16} /> Publish Assignment
            </button>
          </form>
        </div>
      )}

      <style>{`
        .teacher-dashboard-view {
          display: flex; flex-direction: column; gap: 1.5rem;
        }

        .subtab-pill-bar {
          display: flex; gap: 0.35rem; background: var(--bg-tertiary);
          padding: 0.3rem; border-radius: var(--radius-pill); border: 2px solid var(--border-color);
        }

        .subtab-btn {
          display: flex; align-items: center; gap: 0.4rem;
          padding: 0.45rem 0.95rem; border-radius: var(--radius-pill);
          border: none; background: transparent; color: var(--text-secondary);
          font-family: 'Fredoka', cursive, sans-serif; font-size: 0.88rem; cursor: pointer;
        }

        .subtab-btn.active {
          background: var(--color-blue); color: white;
        }

        .section-card { padding: 1.5rem; }

        .section-head-row {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 1.5rem;
        }

        .head-actions { display: flex; gap: 0.75rem; }

        .attendance-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.1rem;
        }

        .att-student-card {
          padding: 1.1rem; display: flex; flex-direction: column; gap: 1rem;
          border: 2px solid var(--border-color);
        }

        .stu-profile-group { display: flex; align-items: center; gap: 0.75rem; }

        .stu-squircle {
          width: 38px; height: 38px; border-radius: var(--radius-sm);
          background: var(--gradient-blue); color: white;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Fredoka', cursive, sans-serif; font-size: 1.1rem;
        }

        .stu-name { font-size: 1rem; }
        .stu-id { font-size: 0.72rem; color: var(--text-muted); }

        .status-buttons-row {
          display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0.4rem;
        }

        .status-btn {
          display: flex; align-items: center; justify-content: center; gap: 0.3rem;
          padding: 0.45rem 0.2rem; border-radius: var(--radius-pill);
          border: 2px solid var(--border-color); background: var(--bg-tertiary);
          color: var(--text-muted); font-family: 'Fredoka', cursive, sans-serif;
          font-size: 0.78rem; cursor: pointer;
        }

        .status-btn.present.selected {
          background: var(--color-green-light); color: var(--color-green-dark); border-color: var(--color-green);
        }
        .status-btn.late.selected {
          background: var(--color-yellow-light); color: var(--color-orange); border-color: var(--color-yellow);
        }
        .status-btn.absent.selected {
          background: var(--color-pink-light); color: var(--color-pink); border-color: var(--color-pink);
        }

        .score-input-pill {
          width: 70px; padding: 0.35rem; border-radius: var(--radius-pill);
          border: 2px solid var(--border-color); background: var(--bg-secondary);
          text-align: center; font-weight: 700; outline: none;
        }

        .max-w-600 { max-width: 620px; margin: 0 auto; }
        .asn-form { display: flex; flex-direction: column; gap: 1rem; }
        .btn-full { width: 100%; margin-top: 0.5rem; }
      `}</style>
    </div>
  );
}
