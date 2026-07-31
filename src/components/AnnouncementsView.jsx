import React, { useState } from 'react';
import { 
  PlusCircle, 
  Clock, 
  User, 
  AlertCircle
} from 'lucide-react';

export default function AnnouncementsView({ announcements, onAddAnnouncement, currentRole }) {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);

  const [newNotice, setNewNotice] = useState({
    title: '',
    category: 'Academic',
    priority: 'High',
    content: ''
  });

  const handleCreateNotice = (e) => {
    e.preventDefault();
    if (!newNotice.title || !newNotice.content) return;

    onAddAnnouncement({
      ...newNotice,
      id: `ANN-${Date.now()}`,
      author: currentRole === 'admin' ? 'Dr. Eleanor Vance (Principal)' : 'Prof. Alan Grant (Faculty Lead)',
      date: new Date().toISOString().split('T')[0]
    });

    setShowAddModal(false);
    setNewNotice({ title: '', category: 'Academic', priority: 'High', content: '' });
  };

  const filteredAnnouncements = announcements.filter(a => {
    if (selectedFilter === 'All') return true;
    return a.category === selectedFilter || a.priority === selectedFilter;
  });

  return (
    <div className="announcements-view-container">
      <div className="glass-card hero-friendly-banner card-border-pink">
        <div className="hero-content">
          <h2>Announcements & Event Hub</h2>
          <p className="banner-sub">Official broadcasts, event updates, and academic notifications</p>
        </div>

        {(currentRole === 'admin' || currentRole === 'teacher') && (
          <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
            <PlusCircle size={18} /> Post Announcement
          </button>
        )}
      </div>

      {/* Category Pills Filter */}
      <div className="filter-pills-bar">
        {['All', 'Urgent', 'Academic', 'Event', 'General'].map((cat) => (
          <button
            key={cat}
            className={`filter-pill-btn ${selectedFilter === cat ? 'active' : ''}`}
            onClick={() => setSelectedFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Notice Cards Grid */}
      <div className="notice-cards-grid">
        {filteredAnnouncements.map((ann) => (
          <div key={ann.id} className="glass-card notice-squircle-card card-border-yellow">
            <div className="notice-top">
              <span className={`badge ${ann.priority === 'Urgent' ? 'badge-absent' : 'badge-admin'}`}>
                {ann.priority === 'Urgent' && <AlertCircle size={12} />}
                {ann.priority}
              </span>
              <span className="category-tag">{ann.category}</span>
            </div>

            <h3 className="notice-headline">{ann.title}</h3>
            <p className="notice-text">{ann.content}</p>

            <div className="notice-footer">
              <div className="meta-item">
                <User size={14} className="text-muted" />
                <span>{ann.author}</span>
              </div>
              <div className="meta-item">
                <Clock size={14} className="text-muted" />
                <span>{ann.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Post Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-head">
              <h3>Publish New Announcement</h3>
              <button className="btn-icon" onClick={() => setShowAddModal(false)}>✕</button>
            </div>
            <form onSubmit={handleCreateNotice} className="modal-body">
              <div className="form-group">
                <label className="form-label">Notice Title</label>
                <input 
                  type="text" 
                  required 
                  className="form-input"
                  placeholder="e.g. Science Fair Registration"
                  value={newNotice.title}
                  onChange={(e) => setNewNotice({...newNotice, title: e.target.value})}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select 
                    className="form-select"
                    value={newNotice.category}
                    onChange={(e) => setNewNotice({...newNotice, category: e.target.value})}
                  >
                    <option value="Academic">Academic</option>
                    <option value="Event">Event</option>
                    <option value="General">General</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Priority Tag</label>
                  <select 
                    className="form-select"
                    value={newNotice.priority}
                    onChange={(e) => setNewNotice({...newNotice, priority: e.target.value})}
                  >
                    <option value="Urgent">Urgent</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Full Details</label>
                <textarea 
                  rows="4" 
                  required 
                  className="form-textarea"
                  placeholder="Type announcement content..."
                  value={newNotice.content}
                  onChange={(e) => setNewNotice({...newNotice, content: e.target.value})}
                />
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Publish Notice</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .announcements-view-container { display: flex; flex-direction: column; gap: 1.5rem; }

        .filter-pills-bar { display: flex; gap: 0.5rem; }

        .filter-pill-btn {
          padding: 0.45rem 1.1rem; border-radius: var(--radius-pill);
          border: 2px solid var(--border-color); background: var(--bg-tertiary);
          color: var(--text-secondary); font-family: 'Fredoka', cursive, sans-serif;
          font-size: 0.85rem; cursor: pointer;
        }

        .filter-pill-btn.active {
          background: var(--color-green); color: white; border-color: var(--color-green);
        }

        .notice-cards-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.25rem;
        }

        .notice-squircle-card {
          padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between; gap: 1rem;
        }

        .notice-top { display: flex; justify-content: space-between; align-items: center; }

        .category-tag {
          font-family: 'Fredoka', cursive, sans-serif; font-size: 0.75rem; color: var(--text-muted);
          text-transform: uppercase;
        }

        .notice-headline { font-size: 1.1rem; }
        .notice-text { font-size: 0.88rem; color: var(--text-secondary); line-height: 1.45; }

        .notice-footer {
          display: flex; justify-content: space-between; padding-top: 1rem;
          border-top: 1px solid var(--border-color); font-size: 0.78rem; color: var(--text-muted);
        }

        .meta-item { display: flex; align-items: center; gap: 0.35rem; }
      `}</style>
    </div>
  );
}
