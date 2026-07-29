import { useState } from 'react'
import './index.css'
import Home from './pages/Home'
import Scanner from './pages/Scanner'
import Tools from './pages/Tools'
import Profile from './pages/Profile'

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Home />;
      case 'scan': return <Scanner />;
      case 'tools': return <Tools />;
      case 'profile': return <Profile />;
      default: return <Home />;
    }
  };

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
      <main style={{ padding: '24px', flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <nav className="glass" style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '480px', display: 'flex', justifyContent: 'space-around', padding: '16px 0', borderTop: '1px solid rgba(0,0,0,0.05)', zIndex: 10 }}>
        <div onClick={() => setActiveTab('home')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer', color: activeTab === 'home' ? 'var(--primary-color)' : 'var(--text-secondary)' }}>
          <div style={{ width: '24px', height: '24px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>🏠</div>
          <span style={{ fontSize: '12px', fontWeight: '500' }}>Home</span>
        </div>
        <div onClick={() => setActiveTab('scan')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer', color: activeTab === 'scan' ? 'var(--primary-color)' : 'var(--text-secondary)' }}>
          <div style={{ width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>🔍</div>
          <span style={{ fontSize: '12px', fontWeight: '500' }}>Scan</span>
        </div>
        <div onClick={() => setActiveTab('tools')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer', color: activeTab === 'tools' ? 'var(--primary-color)' : 'var(--text-secondary)' }}>
          <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>🛠️</div>
          <span style={{ fontSize: '12px', fontWeight: '500' }}>Tools</span>
        </div>
        <div onClick={() => setActiveTab('profile')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer', color: activeTab === 'profile' ? 'var(--primary-color)' : 'var(--text-secondary)' }}>
          <div style={{ width: '24px', height: '24px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>👤</div>
          <span style={{ fontSize: '12px', fontWeight: '500' }}>Profile</span>
        </div>
      </nav>

    </div>
  )
}

export default App
