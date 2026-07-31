import React, { useState } from 'react';
import { 
  GraduationCap, 
  Calendar, 
  FileText, 
  Clock, 
  CheckCircle2, 
  Download, 
  BookOpen, 
  Award,
  UploadCloud
} from 'lucide-react';

export default function StudentDashboard({ data }) {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [activeTab, setActiveTab] = useState('schedule');
  const [showReportCardModal, setShowReportCardModal] = useState(false);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const filteredTimetable = data.timetable.filter(item => item.day === selectedDay);

  return (
    <div className="student-dashboard">
      {/* Student Welcome Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <h2>Welcome Back, Sophia Martinez!</h2>
          <p className="banner-sub">Student ID: <strong>STU-101</strong> • Section 11-A • Academic Year 2026</p>
        </div>
        <div className="banner-actions">
          <button className="btn btn-primary" onClick={() => setShowReportCardModal(true)}>
            <Download size={18} /> Official Report Card
          </button>
        </div>
      </div>

      {/* Quick Metrics */}
      <div className="stats-grid">
        <div className="glass-card stat-card card-border-blue">
          <div className="stat-icon" style={{ background: 'var(--color-blue-light)', color: 'var(--color-blue)' }}>
            <Award size={26} />
          </div>
          <div>
            <span className="stat-label">Cumulative GPA</span>
            <h3 className="stat-val text-blue">3.92 / 4.0</h3>
            <span className="stat-trend text-green">Top 5% of Class</span>
          </div>
        </div>

        <div className="glass-card stat-card card-border-green">
          <div className="stat-icon" style={{ background: 'var(--color-green-light)', color: 'var(--color-green-dark)' }}>
            <CheckCircle2 size={26} />
          </div>
          <div>
            <span className="stat-label">Overall Attendance</span>
            <h3 className="stat-val text-green">96%</h3>
            <span className="stat-trend text-green">48/50 Days Present</span>
          </div>
        </div>

        <div className="glass-card stat-card card-border-yellow">
          <div className="stat-icon" style={{ background: 'var(--color-yellow-light)', color: 'var(--color-orange)' }}>
            <BookOpen size={26} />
          </div>
          <div>
            <span className="stat-label">Active Courses</span>
            <h3 className="stat-val">5 Enrolled</h3>
            <span className="stat-trend text-muted">2 AP Honors</span>
          </div>
        </div>

        <div className="glass-card stat-card card-border-pink">
          <div className="stat-icon" style={{ background: 'var(--color-pink-light)', color: 'var(--color-pink)' }}>
            <FileText size={26} />
          </div>
          <div>
            <span className="stat-label">Pending Homework</span>
            <h3 className="stat-val text-pink">2 Due</h3>
            <span className="stat-trend text-muted">Due this week</span>
          </div>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="student-tabs-bar">
        <button 
          className={`st-pill-tab ${activeTab === 'schedule' ? 'active' : ''}`}
          onClick={() => setActiveTab('schedule')}
        >
          <Calendar size={16} /> Class Schedule & Timetable
        </button>
        <button 
          className={`st-pill-tab ${activeTab === 'grades' ? 'active' : ''}`}
          onClick={() => setActiveTab('grades')}
        >
          <Award size={16} /> Subject Marks & GPA
        </button>
        <button 
          className={`st-pill-tab ${activeTab === 'assignments' ? 'active' : ''}`}
          onClick={() => setActiveTab('assignments')}
        >
          <FileText size={16} /> Homework & Labs
        </button>
      </div>

      {/* Tab 1: Timetable */}
      {activeTab === 'schedule' && (
        <div className="glass-card section-card card-border-blue">
          <div className="day-pills-row">
            {days.map(d => (
              <button 
                key={d} 
                className={`day-pill ${selectedDay === d ? 'active' : ''}`}
                onClick={() => setSelectedDay(d)}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="schedule-timeline">
            {filteredTimetable.length > 0 ? (
              filteredTimetable.map((slot, idx) => (
                <div key={idx} className="timeline-slot-card">
                  <div className="slot-time-pill">
                    <Clock size={16} />
                    <span>{slot.time}</span>
                  </div>
                  <div className="slot-details">
                    <h4>{slot.subject}</h4>
                    <div className="slot-meta">
                      <span>Room: <strong>{slot.room}</strong></span>
                      <span>Teacher: <strong>{slot.teacher}</strong></span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-data">No classes scheduled for {selectedDay}.</div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Subject Marks */}
      {activeTab === 'grades' && (
        <div className="glass-card section-card card-border-yellow">
          <div className="panel-head">
            <h3>Subject Performance Breakdown</h3>
            <span className="badge badge-student">Fall Term Overall</span>
          </div>

          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Term 1</th>
                  <th>Term 2</th>
                  <th>Final Exam</th>
                  <th>Grade</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {data.studentGrades.map((g, idx) => (
                  <tr key={idx}>
                    <td>
                      <div className="subject-title-cell">
                        <BookOpen size={16} className="text-blue" />
                        <strong>{g.subject}</strong>
                      </div>
                    </td>
                    <td>{g.term1}%</td>
                    <td>{g.term2}%</td>
                    <td><strong>{g.finalExam}%</strong></td>
                    <td><span className="gpa-pill">{g.gradeLetter}</span></td>
                    <td><span className="badge badge-present">Passed</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Homework Submissions */}
      {activeTab === 'assignments' && (
        <div className="glass-card section-card card-border-pink">
          <div className="panel-head">
            <h3>Homework & Lab Assignments</h3>
          </div>

          <div className="assignments-grid">
            {data.assignments.map((asn) => (
              <div key={asn.id} className="glass-card asn-squircle-card">
                <div className="asn-header">
                  <span className="badge badge-teacher">{asn.course}</span>
                  <span className={`badge ${asn.submitted ? 'badge-present' : 'badge-absent'}`}>
                    {asn.status}
                  </span>
                </div>

                <h4 className="asn-title">{asn.title}</h4>
                <div className="asn-meta">
                  <span>Due Date: <strong>{asn.dueDate}</strong></span>
                  <span>Total Points: <strong>{asn.totalMarks}</strong></span>
                </div>

                <div className="asn-footer">
                  {asn.submitted ? (
                    <div className="submitted-pill">
                      <CheckCircle2 size={16} className="text-green" />
                      <span>Graded: <strong>{asn.grade}</strong></span>
                    </div>
                  ) : (
                    <button 
                      className="btn btn-primary"
                      onClick={() => alert(`Submitted assignment "${asn.title}" successfully!`)}
                    >
                      <UploadCloud size={14} /> Submit Work
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Official Report Card Modal */}
      {showReportCardModal && (
        <div className="modal-overlay">
          <div className="modal-container report-modal">
            <div className="report-header">
              <div>
                <h2>{data.schoolInfo.name}</h2>
                <p>OFFICIAL ACADEMIC TRANSCRIPT & REPORT CARD</p>
              </div>
              <button className="btn-icon" onClick={() => setShowReportCardModal(false)}>✕</button>
            </div>

            <div className="report-body">
              <div className="report-student-info">
                <div><strong>Student Name:</strong> Sophia Martinez</div>
                <div><strong>Student ID:</strong> STU-101</div>
                <div><strong>Grade / Track:</strong> 11th Grade (Science)</div>
                <div><strong>Academic Year:</strong> 2026 Term 1</div>
              </div>

              <table className="custom-table print-table">
                <thead>
                  <tr>
                    <th>Course Code</th>
                    <th>Subject Title</th>
                    <th>Score</th>
                    <th>Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {data.studentGrades.map((g, idx) => (
                    <tr key={idx}>
                      <td>SCI-30{idx+1}</td>
                      <td>{g.subject}</td>
                      <td>{g.finalExam}%</td>
                      <td><strong>{g.gradeLetter}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="report-summary-box">
                <div><strong>Term GPA:</strong> 3.92</div>
                <div><strong>Cumulative GPA:</strong> 3.92</div>
                <div><strong>Attendance:</strong> 96%</div>
                <div><strong>Standing:</strong> High Honors</div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowReportCardModal(false)}>Close</button>
              <button className="btn btn-primary" onClick={() => window.print()}>
                <Download size={16} /> Print Transcript
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .student-dashboard-view { display: flex; flex-direction: column; gap: 1.5rem; }
        
        .student-tabs-bar {
          display: flex; gap: 0.5rem; border-bottom: 2px solid var(--border-color); padding-bottom: 0.5rem;
        }

        .st-pill-tab {
          display: flex; align-items: center; gap: 0.5rem; padding: 0.55rem 1.2rem;
          border-radius: var(--radius-pill); border: none; background: transparent;
          color: var(--text-secondary); font-family: 'Fredoka', cursive, sans-serif;
          font-size: 0.9rem; cursor: pointer;
        }

        .st-pill-tab.active {
          background: var(--color-blue); color: white;
        }

        .day-pills-row { display: flex; gap: 0.5rem; margin-bottom: 1.25rem; }

        .day-pill {
          padding: 0.45rem 1.1rem; border-radius: var(--radius-pill);
          border: 2px solid var(--border-color); background: var(--bg-tertiary);
          font-family: 'Fredoka', cursive, sans-serif; font-size: 0.85rem; cursor: pointer;
        }

        .day-pill.active {
          background: var(--color-green); color: white; border-color: var(--color-green);
        }

        .schedule-timeline { display: flex; flex-direction: column; gap: 0.75rem; }

        .timeline-slot-card {
          display: flex; align-items: center; gap: 1.5rem; padding: 1rem 1.25rem;
          background: var(--bg-tertiary); border-radius: var(--radius-md);
          border-left: 5px solid var(--color-blue);
        }

        .slot-time-pill {
          display: flex; align-items: center; gap: 0.35rem; font-size: 0.85rem;
          font-family: 'Fredoka', cursive, sans-serif; color: var(--color-blue); min-width: 170px;
        }

        .subject-title-cell { display: flex; align-items: center; gap: 0.5rem; }

        .assignments-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.25rem;
        }

        .asn-squircle-card {
          padding: 1.25rem; display: flex; flex-direction: column; justify-content: space-between; gap: 1rem;
          border: 2px solid var(--border-color);
        }

        .asn-header { display: flex; justify-content: space-between; align-items: center; }
        .asn-title { font-size: 1.05rem; }
        .asn-meta { display: flex; flex-direction: column; font-size: 0.8rem; color: var(--text-muted); }

        .report-modal { max-width: 650px; }
        .report-header {
          background: var(--gradient-blue); color: white; padding: 1.5rem;
          display: flex; justify-content: space-between; align-items: flex-start;
        }
        .report-header h2 { color: white; }
        .report-body { padding: 1.5rem; display: flex; flex-direction: column; gap: 1.25rem; }
        .report-student-info { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; font-size: 0.85rem; }
        .report-summary-box { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; padding: 1rem; background: var(--bg-tertiary); border-radius: var(--radius-md); }
      `}</style>
    </div>
  );
}
