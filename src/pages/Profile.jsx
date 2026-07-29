import React from 'react';

export default function Profile() {
  return (
    <div className="animate-slide-up">
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{ width: '96px', height: '96px', borderRadius: '50%', backgroundColor: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', margin: '0 auto 16px', fontWeight: 'bold' }}>
          J
        </div>
        <h2 style={{ fontSize: '24px', marginBottom: '4px' }}>John Doe</h2>
        <p className="text-secondary">+1 555 000 0000</p>
      </div>

      <div className="card" style={{ padding: '0', overflow: 'hidden', marginBottom: '24px' }}>
        <div style={{ padding: '16px', borderBottom: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontWeight: '500' }}>Premium Plan</span>
          <span className="text-primary" style={{ fontWeight: '600' }}>Active</span>
        </div>
        <div style={{ padding: '16px', borderBottom: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontWeight: '500' }}>Cloud Backup</span>
          <span className="text-secondary">Last backup: Today, 9:41 AM</span>
        </div>
        <div style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', color: '#EF4444' }}>
          <span style={{ fontWeight: '500' }}>Logout</span>
        </div>
      </div>
    </div>
  );
}
