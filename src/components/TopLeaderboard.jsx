import React from 'react';
import { Trophy, BadgeCheck, Star, ThumbsUp, ExternalLink } from 'lucide-react';
import ToolLogo from './ToolLogo';
import { getPricingBadgeClass } from './ToolCard';

export default function TopLeaderboard({
  tools,
  upvotedIds,
  onToggleUpvote,
  onSelectTool,
  getCategoryName,
}) {
  const rankedTools = [...tools]
    .sort((a, b) => {
      const votesA = a.votes + (upvotedIds.includes(a.id) ? 1 : 0);
      const votesB = b.votes + (upvotedIds.includes(b.id) ? 1 : 0);
      return votesB - votesA;
    });

  return (
    <div style={{ padding: '28px 0' }}>
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <Trophy size={26} color="#f59e0b" />
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Top Ranked AI Tools</h1>
        </div>
        <p style={{ color: 'var(--text-secondary)' }}>
          Community-ranked leaderboard of the most popular and upvoted AI tools.
        </p>
      </div>

      <div className="tools-list">
        {rankedTools.map((tool, index) => {
          const isUpvoted = upvotedIds.includes(tool.id);
          const rankColor =
            index === 0 ? '#f59e0b' : index === 1 ? '#94a3b8' : index === 2 ? '#b45309' : 'var(--text-muted)';

          return (
            <div key={tool.id} className="tool-card tool-card-list">
              <div
                style={{
                  width: 36,
                  fontSize: '1.15rem',
                  fontWeight: 800,
                  color: rankColor,
                  textAlign: 'center',
                  flexShrink: 0,
                }}
              >
                #{index + 1}
              </div>

              <div
                style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 1, cursor: 'pointer', minWidth: 0 }}
                onClick={() => onSelectTool(tool)}
              >
                <ToolLogo tool={tool} size={48} />
                <div style={{ minWidth: 0 }}>
                  <div className="tool-title-row">
                    <h3 className="tool-name">{tool.name}</h3>
                    {tool.verified && <BadgeCheck size={16} color="#3b82f6" />}
                    <span className={`badge ${getPricingBadgeClass(tool.pricing)}`}>{tool.pricing}</span>
                  </div>
                  <p className="tool-tagline" style={{ marginBottom: 4 }}>{tool.tagline}</p>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <span>{getCategoryName(tool.category)}</span>
                    <span>•</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', color: '#f59e0b', fontWeight: 600 }}>
                      <Star size={12} fill="#f59e0b" /> {tool.rating}
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
                <button
                  className={`upvote-btn ${isUpvoted ? 'upvoted' : ''}`}
                  onClick={() => onToggleUpvote(tool.id)}
                >
                  <ThumbsUp size={14} />
                  <span>{(tool.votes + (isUpvoted ? 1 : 0)).toLocaleString()}</span>
                </button>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="visit-btn"
                >
                  Visit <ExternalLink size={13} />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
