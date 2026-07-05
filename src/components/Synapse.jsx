import React from 'react';

/**
 * Signature visual motif for Company Brain: a constellation of nodes
 * connected by thin traced lines, echoing the product's thesis that
 * "knowledge is relationships between information."
 */
export default function Synapse({ className = '', nodeCount = 18, seed = 7 }) {
  const nodes = React.useMemo(() => {
    let s = seed;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    return Array.from({ length: nodeCount }, (_, i) => ({
      id: i,
      x: rand() * 100,
      y: rand() * 100,
      r: 1 + rand() * 1.6,
    }));
  }, [nodeCount, seed]);

  const links = React.useMemo(() => {
    const result = [];
    nodes.forEach((n, i) => {
      const next = nodes[(i + 1) % nodes.length];
      const dist = Math.hypot(n.x - next.x, n.y - next.y);
      if (dist < 55) result.push([n, next]);
      const skip = nodes[(i + 3) % nodes.length];
      const dist2 = Math.hypot(n.x - skip.x, n.y - skip.y);
      if (dist2 < 35) result.push([n, skip]);
    });
    return result;
  }, [nodes]);

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      {links.map(([a, b], i) => (
        <line
          key={i}
          x1={a.x}
          y1={a.y}
          x2={b.x}
          y2={b.y}
          stroke="url(#synapse-grad)"
          strokeWidth="0.15"
          opacity="0.5"
        />
      ))}
      {nodes.map((n) => (
        <circle
          key={n.id}
          cx={n.x}
          cy={n.y}
          r={n.r * 0.35}
          className="fill-cyan"
          opacity="0.7"
        >
          <animate
            attributeName="opacity"
            values="0.25;0.9;0.25"
            dur={`${4 + (n.id % 5)}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}
      <defs>
        <linearGradient id="synapse-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5FE6D3" />
          <stop offset="100%" stopColor="#E5AE3E" />
        </linearGradient>
      </defs>
    </svg>
  );
}
