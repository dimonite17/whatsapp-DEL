import { useState } from 'react'
import './index.css'

function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', paddingBottom: '80px' }}>
      {/* Header */}
      <header className="glass" style={{ padding: '20px 24px', position: 'sticky', top: 0, zIndex: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '24px', margin: 0, color: 'var(--text-primary)' }}>Contact<span className="text-primary">IQ</span></h1>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
          J
        </div>
      </header>

      {/* Main Content */}
      <main style={{ padding: '24px', flex: 1 }} className="animate-slide-up">
        
        {/* Health Score Card */}
        <div className="card" style={{ marginBottom: '24px', background: 'linear-gradient(135deg, #02DF82 0%, #030F0F 100%)', color: 'white' }}>
          <h3 style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px', marginBottom: '8px', fontWeight: '500' }}>Phone Contact Health</h3>
          <div className="flex items-center justify-between">
            <span style={{ fontSize: '36px', fontWeight: '700' }}>82%</span>
            <span style={{ backgroundColor: 'rgba(255,255,255,0.2)', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', fontWeight: '600' }}>Excellent</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
          <div className="card flex" style={{ flexDirection: 'column', gap: '8px' }}>
            <span className="text-secondary" style={{ fontSize: '14px' }}>Total Contacts</span>
            <span style={{ fontSize: '24px', fontWeight: '700' }}>1,432</span>
          </div>
          <div className="card flex" style={{ flexDirection: 'column', gap: '8px' }}>
            <span className="text-secondary" style={{ fontSize: '14px' }}>Duplicates</span>
            <span style={{ fontSize: '24px', fontWeight: '700', color: '#EF4444' }}>142</span>
          </div>
          <div className="card flex" style={{ flexDirection: 'column', gap: '8px' }}>
            <span className="text-secondary" style={{ fontSize: '14px' }}>Inactive</span>
            <span style={{ fontSize: '24px', fontWeight: '700', color: '#F59E0B' }}>68</span>
          </div>
          <div className="card flex" style={{ flexDirection: 'column', gap: '8px' }}>
            <span className="text-secondary" style={{ fontSize: '14px' }}>Empty</span>
            <span style={{ fontSize: '24px', fontWeight: '700' }}>93</span>
          </div>
        </div>

        {/* Quick Actions */}
        <h2 style={{ fontSize: '18px', marginBottom: '16px' }}>Quick Actions</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button className="btn" style={{ width: '100%', justifyContent: 'space-between' }}>
            <span>One Tap Scan</span>
            <span>→</span>
          </button>
          <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'space-between' }}>
            <span>Clean Duplicates</span>
            <span>→</span>
          </button>
        </div>

      </main>

      {/* Bottom Navigation */}
      <nav className="glass" style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '480px', display: 'flex', justifyContent: 'space-around', padding: '16px 0', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
        <div onClick={() => setActiveTab('home')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer', color: activeTab === 'home' ? 'var(--primary-color)' : 'var(--text-secondary)' }}>
          <div style={{ width: '24px', height: '24px', backgroundColor: 'currentColor', borderRadius: '4px' }}></div>
          <span style={{ fontSize: '12px', fontWeight: '500' }}>Home</span>
        </div>
        <div onClick={() => setActiveTab('scan')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer', color: activeTab === 'scan' ? 'var(--primary-color)' : 'var(--text-secondary)' }}>
          <div style={{ width: '24px', height: '24px', backgroundColor: 'currentColor', borderRadius: '50%' }}></div>
          <span style={{ fontSize: '12px', fontWeight: '500' }}>Scan</span>
        </div>
        <div onClick={() => setActiveTab('tools')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer', color: activeTab === 'tools' ? 'var(--primary-color)' : 'var(--text-secondary)' }}>
          <div style={{ width: '24px', height: '24px', backgroundColor: 'currentColor', clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}></div>
          <span style={{ fontSize: '12px', fontWeight: '500' }}>Tools</span>
        </div>
        <div onClick={() => setActiveTab('profile')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer', color: activeTab === 'profile' ? 'var(--primary-color)' : 'var(--text-secondary)' }}>
          <div style={{ width: '24px', height: '24px', backgroundColor: 'currentColor', borderRadius: '4px' }}></div>
          <span style={{ fontSize: '12px', fontWeight: '500' }}>Profile</span>
        </div>
      </nav>

    </div>
  )
}

export default App
