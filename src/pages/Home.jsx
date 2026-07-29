import React from 'react';
import { stats, contacts } from '../data/mockData';

export default function Home() {
  return (
    <div className="animate-slide-up">
      {/* Health Score Card */}
      <div className="card" style={{ marginBottom: '24px', background: 'linear-gradient(135deg, #02DF82 0%, #01b86a 100%)', color: 'white' }}>
        <h3 style={{ color: 'rgba(255,255,255,0.9)', fontSize: '14px', marginBottom: '8px', fontWeight: '500' }}>Phone Contact Health</h3>
        <div className="flex items-center justify-between">
          <span style={{ fontSize: '36px', fontWeight: '700' }}>{stats.healthScore}%</span>
          <span style={{ backgroundColor: 'rgba(255,255,255,0.2)', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', fontWeight: '600' }}>Excellent</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
        <div className="card flex" style={{ flexDirection: 'column', gap: '8px' }}>
          <span className="text-secondary" style={{ fontSize: '14px' }}>Total Contacts</span>
          <span style={{ fontSize: '24px', fontWeight: '700' }}>{stats.total.toLocaleString()}</span>
        </div>
        <div className="card flex" style={{ flexDirection: 'column', gap: '8px' }}>
          <span className="text-secondary" style={{ fontSize: '14px' }}>Duplicates</span>
          <span style={{ fontSize: '24px', fontWeight: '700', color: '#EF4444' }}>{stats.duplicates}</span>
        </div>
      </div>

      <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
        <h2 style={{ fontSize: '18px' }}>Recent Contacts</h2>
        <span className="text-primary" style={{ fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>View All</span>
      </div>
      
      {/* Contact List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {contacts.slice(0, 4).map(contact => (
          <div key={contact.id} className="flex items-center" style={{ gap: '16px', padding: '8px 0', borderBottom: '1px solid #E5E7EB' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'var(--text-secondary)' }}>
              {contact.name ? contact.name.charAt(0) : '?'}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '600', fontSize: '16px', marginBottom: '4px' }}>{contact.name || 'Unknown'}</div>
              <div className="text-secondary" style={{ fontSize: '14px' }}>{contact.phone}</div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              {contact.hasWhatsapp && (
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(2, 223, 130, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-color)' }}>
                  W
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
