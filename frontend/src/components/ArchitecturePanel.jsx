export default function ArchitecturePanel({ details }) {
  if (!details) {
    return (
      <div className="panel architecture-panel">
        <div className="panel-header">
          <h2>Architecture Details</h2>
        </div>
        <div className="panel-content">
          <div className="empty-state">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <line x1="21" y1="10" x2="3" y2="10"></line>
              <line x1="21" y1="6" x2="3" y2="6"></line>
              <line x1="21" y1="14" x2="3" y2="14"></line>
              <line x1="21" y1="18" x2="3" y2="18"></line>
            </svg>
            <p>Awaiting layout generation...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="panel architecture-panel">
      <div className="panel-header">
        <h2>Architecture Details</h2>
      </div>
      <div className="panel-content">
        <h3 className="section-title">Selected Topology</h3>
        <p className="reasoning-text" style={{color: 'var(--accent-cyan)', fontWeight: 'bold'}}>{details.topology}</p>
        
        <h3 className="section-title">Design Reasoning</h3>
        <ul className="feature-list">
          {details.reasoning.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
        
        <h3 className="section-title">Recommended Features</h3>
        <ul className="feature-list">
          {details.recommended_features.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
        
        <h3 className="section-title">Tradeoff Analysis</h3>
        <ul className="tradeoff-list">
          {details.tradeoffs.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
