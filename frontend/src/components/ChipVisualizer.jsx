import { useRef } from 'react';

export default function ChipVisualizer({ layout }) {
  const svgRef = useRef(null);

  const exportSvg = () => {
    if (!svgRef.current) return;
    const svgData = new XMLSerializer().serializeToString(svgRef.current);
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'quantum_chip_layout.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!layout) {
    return (
      <div className="panel visualizer-panel">
        <div className="panel-header">
          <h2>Conceptual Chip Layout</h2>
        </div>
        <div className="panel-content canvas-container">
          <div className="empty-state">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="3" y1="9" x2="21" y2="9"></line>
              <line x1="9" y1="21" x2="9" y2="9"></line>
            </svg>
            <p>Waiting for architecture parameters to generate layout...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="panel visualizer-panel">
      <div className="panel-header">
        <h2>Conceptual Chip Layout</h2>
      </div>
      <div className="panel-content canvas-container" style={{position: 'relative'}}>
        <button className="export-btn" onClick={exportSvg}>Export SVG</button>
        <svg 
          ref={svgRef}
          className="svg-chip" 
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Substrate */}
          <rect className="chip-substrate" x="0" y="0" width={layout.width} height={layout.height} />
          
          {/* Feedlines */}
          {layout.feedlines?.map(fl => (
            <g key={fl.id}>
              <line className="feedline" x1="0" y1={fl.y} x2={layout.width} y2={fl.y} />
              <line className="feedline-core" x1="0" y1={fl.y} x2={layout.width} y2={fl.y} />
            </g>
          ))}
          
          {/* Resonator Connections */}
          {layout.connections?.map((conn, i) => {
            const src = layout.qubits.find(q => q.id === conn.source);
            const tgt = layout.qubits.find(q => q.id === conn.target);
            if (!src || !tgt) return null;
            // Draw a curved bus path
            const midX = (src.x + tgt.x) / 2;
            const midY = (src.y + tgt.y) / 2;
            const path = `M ${src.x} ${src.y} Q ${src.x} ${midY}, ${midX} ${midY} T ${tgt.x} ${tgt.y}`;
            return <path key={i} className="resonator-bus" d={path} />;
          })}
          
          {/* Readout Lines */}
          {layout.readouts?.map((r, i) => {
            const q = layout.qubits.find(qubit => qubit.id === r.qubit);
            if (!q) return null;
            const feedline = layout.feedlines.find(fl => (r.path === 'up' ? fl.y < q.y : fl.y > q.y));
            if (!feedline) return null;
            const path = `M ${q.x} ${q.y} Q ${q.x+20} ${(q.y + feedline.y)/2}, ${q.x} ${feedline.y}`;
            return <path key={`r-${i}`} className="readout-line" d={path} />;
          })}
          
          {/* Transmon Qubits */}
          {layout.qubits?.map(q => (
            <g key={q.id} transform={`translate(${q.x}, ${q.y})`}>
              {/* Plus-shaped transmon pad */}
              <path className="transmon-pad" d="M -15,-5 h 10 v -10 h 10 v 10 h 10 v 10 h -10 v 10 h -10 v -10 h -10 z" />
              <text className="qubit-label" x="-8" y="5">{q.id}</text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
