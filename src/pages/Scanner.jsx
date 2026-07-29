import React, { useState, useEffect } from 'react';

export default function Scanner() {
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scanComplete, setScanComplete] = useState(false);

  useEffect(() => {
    let interval;
    if (isScanning && progress < 100) {
      interval = setInterval(() => {
        setProgress(prev => Math.min(prev + 5, 100));
      }, 100);
    } else if (progress === 100) {
      setIsScanning(false);
      setScanComplete(true);
    }
    return () => clearInterval(interval);
  }, [isScanning, progress]);

  const startScan = () => {
    setIsScanning(true);
    setProgress(0);
    setScanComplete(false);
  };

  return (
    <div className="animate-slide-up" style={{ textAlign: 'center', paddingTop: '24px' }}>
      <div style={{ width: '120px', height: '120px', margin: '0 auto 32px', borderRadius: '50%', background: 'rgba(2, 223, 130, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px' }}>
          🔍
        </div>
      </div>
      
      <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Smart Contact Scan</h2>
      <p className="text-secondary" style={{ marginBottom: '32px', padding: '0 16px' }}>
        Scan your contacts to find duplicates, invalid numbers, and improve your overall contact health.
      </p>

      {!isScanning && !scanComplete && (
        <button className="btn" onClick={startScan} style={{ width: '100%', maxWidth: '280px' }}>
          Start Scan
        </button>
      )}

      {isScanning && (
        <div style={{ padding: '0 24px' }}>
          <div style={{ fontWeight: '600', marginBottom: '16px', fontSize: '18px' }}>Scanning {progress}%</div>
          <div style={{ width: '100%', height: '8px', background: '#E5E7EB', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${progress}%`, height: '100%', background: 'var(--primary-color)', transition: 'width 0.1s linear' }}></div>
          </div>
          <p className="text-secondary" style={{ marginTop: '16px', fontSize: '14px' }}>Analyzing 1,432 contacts...</p>
        </div>
      )}

      {scanComplete && (
        <div className="card animate-slide-up" style={{ textAlign: 'left', marginTop: '24px' }}>
          <h3 style={{ fontSize: '18px', marginBottom: '16px', borderBottom: '1px solid #eee', paddingBottom: '12px' }}>Scan Report</h3>
          <div className="flex justify-between items-center" style={{ marginBottom: '12px' }}>
            <span>Total Analyzed</span>
            <span style={{ fontWeight: '600' }}>1,432</span>
          </div>
          <div className="flex justify-between items-center" style={{ marginBottom: '12px', color: '#EF4444' }}>
            <span>Duplicates Found</span>
            <span style={{ fontWeight: '600' }}>142</span>
          </div>
          <div className="flex justify-between items-center" style={{ marginBottom: '12px', color: '#F59E0B' }}>
            <span>Invalid Numbers</span>
            <span style={{ fontWeight: '600' }}>93</span>
          </div>
          <button className="btn" style={{ width: '100%', marginTop: '16px' }}>
            Clean Up Now
          </button>
        </div>
      )}
    </div>
  );
}
