import React from 'react';

export const KnowledgeVisualization: React.FC = () => {
  return (
    <svg
      viewBox="0 0 200 200"
      className="mx-auto mb-6 w-48 h-48 animate-float-slow"
      aria-hidden="true"
    >
      {/* Central node */}
      <circle cx="100" cy="100" r="12" fill="hsl(var(--accent-primary))" />
      {/* Connected nodes */}
      {[
        { cx: 50, cy: 50, label: 'Cases' },
        { cx: 150, cy: 50, label: 'Docs' },
        { cx: 50, cy: 150, label: 'Root Causes' },
        { cx: 150, cy: 150, label: 'Resolutions' },
      ].map((node, i) => (
        <g key={i} className="group">
          <line
            x1="100"
            y1="100"
            x2={node.cx}
            y2={node.cy}
            stroke="hsl(var(--accent-secondary))"
            strokeWidth="2"
            className="stroke-dasharray-4 stroke-dashoffset-8 animate-[dash 3s linear infinite]"
          />
          <circle cx={node.cx} cy={node.cy} r="8" fill="hsl(var(--accent-secondary))" />
          <title>{node.label}</title>
        </g>
      ))}
    </svg>
  );
};
