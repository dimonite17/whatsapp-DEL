import React from 'react';

export default function Tools() {
  const tools = [
    { id: 1, title: 'Merge Duplicates', count: '142 found', icon: '👥', color: '#EF4444' },
    { id: 2, title: 'Invalid Numbers', count: '93 found', icon: '⚠️', color: '#F59E0B' },
    { id: 3, title: 'Empty Contacts', count: '12 found', icon: '📇', color: '#6B7280' },
    { id: 4, title: 'WhatsApp Check', count: 'Analyze', icon: '💬', color: '#02DF82' }
  ];

  return (
    <div className="animate-slide-up">
      <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>Clean Up Tools</h2>
      <p className="text-secondary" style={{ marginBottom: '24px' }}>Free up space and organize your contacts with AI-powered suggestions.</p>

      <div style={{ display: 'grid', gap: '16px' }}>
        {tools.map(tool => (
          <div key={tool.id} className="card flex items-center" style={{ padding: '16px', gap: '16px', cursor: 'pointer' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: `${tool.color}15`, color: tool.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>
              {tool.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '600', fontSize: '16px', marginBottom: '4px' }}>{tool.title}</div>
              <div className="text-secondary" style={{ fontSize: '14px' }}>{tool.count}</div>
            </div>
            <div style={{ color: 'var(--text-secondary)' }}>→</div>
          </div>
        ))}
      </div>
    </div>
  );
}
