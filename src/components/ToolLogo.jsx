import React, { useState } from 'react';

export default function ToolLogo({ tool, size = 48 }) {
  const [imgError, setImgError] = useState(false);

  const initials = tool.name
    .split(' ')
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase();

  return (
    <div
      className="tool-logo"
      style={{
        width: size,
        height: size,
        backgroundColor: tool.bgColor || '#6366f1',
        fontSize: size * 0.36,
      }}
    >
      {tool.logo && !imgError ? (
        <img
          src={tool.logo}
          alt={`${tool.name} logo`}
          loading="lazy"
          onError={() => setImgError(true)}
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}
