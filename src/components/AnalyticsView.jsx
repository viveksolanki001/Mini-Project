import React from 'react';
import { 
  TrendingUp, 
  Users, 
  Award
} from 'lucide-react';

export default function AnalyticsView({ data }) {
  const gradeDistribution = [
    { grade: 'A+', count: 320, color: '#5cb836' },
    { grade: 'A', count: 480, color: '#1778b0' },
    { grade: 'B', count: 310, color: '#ffc107' },
    { grade: 'C', count: 120, color: '#f77f00' },
    { grade: 'D/F', count: 25, color: '#ef476f' }
  ];

  const monthlyAttendance = [
    { month: 'Mar', rate: 94.2 },
    { month: 'Apr', rate: 95.8 },
    { month: 'May', rate: 96.1 },
    { month: 'Jun', rate: 93.9 },
    { month: 'Jul', rate: 95.8 }
  ];

  const maxCount = Math.max(...gradeDistribution.map(g => g.count));

  return (
    <div className="analytics-view-container">
      <div className="analytics-hero">
        <div className="hero-content">
          <h2>School-Wide Performance Analytics</h2>
          <p className="banner-sub">Visual insights, grade distributions, and attendance metrics</p>
        </div>
      </div>

      {/* Summary Stat Cards */}
      <div className="stats-grid">
        <div className="glass-card stat-card card-border-blue">
          <div className="stat-icon" style={{ background: 'var(--color-blue-light)', color: 'var(--color-blue)' }}>
            <Award size={26} />
          </div>
          <div>
            <span className="stat-label">Average School GPA</span>
            <h3 className="stat-val text-blue">3.64</h3>
            <span className="stat-trend text-green">↑ 0.12 vs 2025</span>
          </div>
        </div>

        <div className="glass-card stat-card card-border-green">
          <div className="stat-icon" style={{ background: 'var(--color-green-light)', color: 'var(--color-green-dark)' }}>
            <TrendingUp size={26} />
          </div>
          <div>
            <span className="stat-label">Term Attendance Rate</span>
            <h3 className="stat-val text-green">95.8%</h3>
            <span className="stat-trend text-green">+1.4% Target Achieved</span>
          </div>
        </div>

        <div className="glass-card stat-card card-border-pink">
          <div className="stat-icon" style={{ background: 'var(--color-pink-light)', color: 'var(--color-pink)' }}>
            <Users size={26} />
          </div>
          <div>
            <span className="stat-label">Graduation Rate</span>
            <h3 className="stat-val">99.2%</h3>
            <span className="stat-trend text-blue">Top Regional Rank</span>
          </div>
        </div>
      </div>

      {/* Visual Charts Grid */}
      <div className="charts-grid-layout">
        {/* Grade Distribution Bar Chart */}
        <div className="glass-card chart-card card-border-green">
          <div className="chart-head">
            <h3>Grade Distribution Spectrum</h3>
            <span className="subtext">Fall 2026 Academic Term</span>
          </div>

          <div className="bar-chart-container">
            {gradeDistribution.map((item) => {
              const heightPercent = (item.count / maxCount) * 100;
              return (
                <div key={item.grade} className="bar-column">
                  <span className="bar-val">{item.count}</span>
                  <div className="bar-track">
                    <div 
                      className="bar-fill" 
                      style={{ 
                        height: `${heightPercent}%`, 
                        backgroundColor: item.color 
                      }}
                    />
                  </div>
                  <strong className="bar-label">{item.grade}</strong>
                </div>
              );
            })}
          </div>
        </div>

        {/* Monthly Attendance Trend Line Chart */}
        <div className="glass-card chart-card card-border-blue">
          <div className="chart-head">
            <h3>Monthly Attendance Trend</h3>
            <span className="subtext">Percentage of students present daily</span>
          </div>

          <div className="line-chart-container">
            <svg className="svg-chart" viewBox="0 0 400 150">
              <polyline
                fill="none"
                stroke="url(#friendlyGradient)"
                strokeWidth="5"
                strokeLinecap="round"
                points="30,80 110,40 190,30 270,85 350,40"
              />
              <defs>
                <linearGradient id="friendlyGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#1778b0" />
                  <stop offset="100%" stopColor="#5cb836" />
                </linearGradient>
              </defs>
              <circle cx="30" cy="80" r="6" fill="#1778b0" />
              <circle cx="110" cy="40" r="6" fill="#1778b0" />
              <circle cx="190" cy="30" r="6" fill="#1778b0" />
              <circle cx="270" cy="85" r="6" fill="#1778b0" />
              <circle cx="350" cy="40" r="6" fill="#5cb836" />
            </svg>

            <div className="chart-x-labels">
              {monthlyAttendance.map(m => (
                <div key={m.month} className="x-label-item">
                  <strong>{m.month}</strong>
                  <span>{m.rate}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .analytics-view-container { display: flex; flex-direction: column; gap: 1.5rem; }

        .charts-grid-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }

        .chart-card { padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between; }

        .bar-chart-container {
          display: flex; justify-content: space-around; align-items: flex-end;
          height: 200px; padding-top: 1rem;
        }

        .bar-column {
          display: flex; flex-direction: column; align-items: center; gap: 0.5rem;
          height: 100%; justify-content: flex-end; width: 45px;
        }

        .bar-val { font-size: 0.78rem; font-weight: 800; color: var(--text-muted); }

        .bar-track {
          width: 100%; height: 140px; background: var(--bg-tertiary);
          border-radius: var(--radius-md); display: flex; align-items: flex-end; overflow: hidden;
        }

        .bar-fill {
          width: 100%; border-radius: var(--radius-md) var(--radius-md) 0 0;
          transition: height 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .bar-label { font-family: 'Fredoka', cursive, sans-serif; font-size: 0.9rem; }

        .line-chart-container { display: flex; flex-direction: column; gap: 1rem; }
        .svg-chart { width: 100%; height: 150px; }
        .chart-x-labels { display: flex; justify-content: space-between; padding: 0 0.5rem; }

        .x-label-item { display: flex; flex-direction: column; align-items: center; font-size: 0.82rem; }
        .x-label-item strong { font-family: 'Fredoka', cursive, sans-serif; }
        .x-label-item span { font-size: 0.72rem; color: var(--text-muted); }

        @media (max-width: 900px) {
          .charts-grid-layout { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
