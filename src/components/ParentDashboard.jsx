import React, { useState } from 'react';
import { 
  CreditCard, 
  CheckCircle2, 
  Send, 
  Download
} from 'lucide-react';

export default function ParentDashboard({ data, onPayInvoice }) {
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [teacherMessage, setTeacherMessage] = useState('');

  const handlePaySubmit = (e) => {
    e.preventDefault();
    if (!selectedInvoice) return;

    onPayInvoice(selectedInvoice.id);
    setPaymentSuccess(true);
    setTimeout(() => {
      setPaymentSuccess(false);
      setSelectedInvoice(null);
    }, 2000);
  };

  return (
    <div className="parent-dashboard-view">
      {/* Parent Welcome Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <h2>Welcome, Mr. Carlos Martinez</h2>
          <p className="banner-sub">Monitoring Academic Progress for: <strong>Sophia Martinez (Grade 11-A)</strong></p>
        </div>
        
        <div className="child-badge-pill">
          <div className="child-avatar-circle">S</div>
          <div>
            <strong>Sophia Martinez</strong>
            <span className="sub-text">GPA: 3.92 • Attendance: 96%</span>
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="parent-grid-layout">
        {/* Fee Management & Invoices */}
        <div className="glass-card section-card card-border-blue">
          <div className="section-head-row">
            <div>
              <h3>Tuition & Fee Payment Portal</h3>
              <p className="subtext">View term invoices, due dates, and official receipts</p>
            </div>
            <CreditCard className="text-orange" size={26} />
          </div>

          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Invoice ID</th>
                  <th>Fee Description</th>
                  <th>Amount</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {data.invoices.map((inv) => (
                  <tr key={inv.id}>
                    <td><strong>{inv.id}</strong></td>
                    <td>{inv.title}</td>
                    <td><strong className="text-blue">{inv.amount}</strong></td>
                    <td>{inv.dueDate}</td>
                    <td>
                      <span className={`badge ${inv.status === 'Paid' ? 'badge-present' : 'badge-absent'}`}>
                        {inv.status}
                      </span>
                    </td>
                    <td>
                      {inv.status === 'Paid' ? (
                        <button className="btn btn-secondary btn-sm" onClick={() => alert(`Receipt #${inv.transactionId} downloaded!`)}>
                          <Download size={12} /> Receipt
                        </button>
                      ) : (
                        <button className="btn btn-primary btn-sm" onClick={() => setSelectedInvoice(inv)}>
                          Pay Now
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Direct Message to Teacher */}
        <div className="glass-card section-card card-border-pink">
          <div className="section-head-row">
            <div>
              <h3>Message Class Teacher</h3>
              <p className="subtext">Prof. Alan Grant (Physics Lead)</p>
            </div>
            <Send className="text-blue" size={22} />
          </div>

          <div className="message-form-group">
            <div className="form-group">
              <label className="form-label">Subject</label>
              <input type="text" className="form-input" defaultValue="Inquiry regarding Fall Exam Schedule" />
            </div>

            <div className="form-group">
              <label className="form-label">Message Content</label>
              <textarea 
                rows="4" 
                className="form-textarea"
                placeholder="Write your note to the class teacher..."
                value={teacherMessage}
                onChange={(e) => setTeacherMessage(e.target.value)}
              />
            </div>

            <button 
              className="btn btn-blue-pill"
              onClick={() => {
                if(!teacherMessage) return;
                alert('Your note has been sent to Prof. Alan Grant.');
                setTeacherMessage('');
              }}
            >
              <Send size={14} /> Send Note
            </button>
          </div>
        </div>
      </div>

      {/* Fee Payment Modal */}
      {selectedInvoice && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-head">
              <h3>Fee Payment Gateway</h3>
              <button className="btn-icon" onClick={() => setSelectedInvoice(null)}>✕</button>
            </div>

            {paymentSuccess ? (
              <div className="modal-body text-center flex-col-center">
                <CheckCircle2 size={54} className="text-green" />
                <h3 style={{ marginTop: '0.75rem' }}>Payment Successful!</h3>
                <p className="subtext">Transaction ID: TXN-{Math.floor(1000000 + Math.random()*9000000)}</p>
              </div>
            ) : (
              <form onSubmit={handlePaySubmit} className="modal-body">
                <div className="invoice-summary-box">
                  <span>Item: <strong>{selectedInvoice.title}</strong></span>
                  <span className="pay-amount">{selectedInvoice.amount}</span>
                </div>

                <div className="form-group">
                  <label className="form-label">Cardholder Name</label>
                  <input type="text" className="form-input" defaultValue="Carlos Martinez" required />
                </div>

                <div className="form-group">
                  <label className="form-label">Card Number</label>
                  <input type="text" className="form-input" placeholder="4532 •••• •••• 8921" required />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Expiry</label>
                    <input type="text" className="form-input" placeholder="09/28" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">CVC</label>
                    <input type="password" className="form-input" placeholder="•••" required />
                  </div>
                </div>

                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setSelectedInvoice(null)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Confirm Payment</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <style>{`
        .parent-dashboard-view { display: flex; flex-direction: column; gap: 1.5rem; }

        .child-badge-pill {
          display: flex; align-items: center; gap: 0.75rem;
          background: var(--bg-secondary); padding: 0.6rem 1rem;
          border-radius: var(--radius-pill); border: 2px solid var(--border-color);
        }

        .child-avatar-circle {
          width: 34px; height: 34px; border-radius: var(--radius-pill);
          background: var(--gradient-amber); color: white;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Fredoka', cursive, sans-serif; font-size: 1.1rem;
        }

        .parent-grid-layout {
          display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem;
        }

        .message-form-group { display: flex; flex-direction: column; gap: 1rem; }

        .invoice-summary-box {
          display: flex; justify-content: space-between; align-items: center;
          padding: 1rem; background: var(--bg-tertiary); border-radius: var(--radius-md); margin-bottom: 1.25rem;
        }

        .pay-amount { font-size: 1.4rem; font-family: 'Fredoka', cursive, sans-serif; color: var(--color-blue); }

        .form-textarea {
          padding: 0.6rem 0.85rem; border-radius: var(--radius-md);
          border: 2px solid var(--border-color); background: var(--bg-tertiary);
          color: var(--text-primary); outline: none; font-family: 'Nunito', sans-serif;
        }

        @media (max-width: 900px) {
          .parent-grid-layout { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
