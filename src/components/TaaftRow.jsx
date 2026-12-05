import React from 'react';
import { BadgeCheck, Bookmark, ExternalLink, ThumbsUp, GitCompare, Check } from 'lucide-react';
import ToolLogo from './ToolLogo';
import { getPricingBadgeClass } from './ToolCard';
import { useFavorites } from '../context/AppContext';

export default function TaaftRow({
  tool,
  categoryName,
  isUpvoted,
  onToggleUpvote,
  onSelectTool,
  onSelectCategory,
  onSelectTag,
  isCompared,
  onToggleCompare,
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(tool.id);

  const shortDate = (tool.dateAdded || '2024').slice(0, 7);
  const voteCount = tool.votes + (isUpvoted ? 1 : 0);

  return (
    <div className="taaft-row">
      {/* Left column: Release date & Upvotes */}
      <div className="row-meta-left">
        <span>{shortDate}</span>
        <button
          className={`upvote-btn ${isUpvoted ? 'upvoted' : ''}`}
          style={{ padding: '2px 6px', fontSize: '0.71rem' }}
          onClick={() => onToggleUpvote(tool.id)}
          title="Upvote tool"
        >
          <ThumbsUp size={10} />
          <span>{voteCount >= 1000 ? `${(voteCount / 1000).toFixed(1)}k` : voteCount}</span>
        </button>
      </div>

      {/* Main Tool Identity */}
      <div className="row-tool-info" onClick={() => onSelectTool(tool)}>
        <ToolLogo tool={tool} size={40} />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 700, fontSize: '0.94rem' }}>{tool.name}</span>
            {tool.verified && <BadgeCheck size={14} color="#3b82f6" title="Verified AI" />}
            <span className={`badge ${getPricingBadgeClass(tool.pricing)}`}>{tool.pricing}</span>
            {tool.isNew && <span className="badge badge-new">New</span>}
          </div>
          <div
            style={{
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              marginTop: '2px',
            }}
          >
            {tool.tagline}
          </div>
        </div>
      </div>

      {/* Middle Task / Category Pill */}
      <div>
        <button
          className="row-task-pill"
          onClick={() => (onSelectCategory ? onSelectCategory(tool.category) : onSelectTool(tool))}
          title={`Filter by ${categoryName}`}
        >
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-primary)', flexShrink: 0 }} />
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{categoryName}</span>
        </button>
      </div>

      {/* Tags */}
      <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
        {tool.tags.slice(0, 2).map((tag) => (
          <button
            key={tag}
            className="badge badge-neutral"
            style={{ cursor: 'pointer' }}
            onClick={() => onSelectTag && onSelectTag(tag)}
          >
            #{tag}
          </button>
        ))}
      </div>

      {/* Right Actions: Compare, Bookmark Count, Visit */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <button
          className={`compare-chip ${isCompared ? 'selected' : ''}`}
          onClick={() => onToggleCompare(tool)}
          title="Compare side-by-side"
        >
          {isCompared ? <Check size={12} /> : <GitCompare size={12} />}
        </button>

        <button
          className={`bookmark-pill ${saved ? 'saved' : ''}`}
          onClick={() => toggleFavorite(tool.id)}
          title={saved ? 'Remove bookmark' : 'Save tool'}
        >
          <Bookmark size={13} fill={saved ? 'currentColor' : 'none'} />
          <span>{Math.max(1, Math.round(tool.rating * 2))}</span>
        </button>

        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="icon-btn"
          title={`Visit ${tool.name}`}
        >
          <ExternalLink size={13} />
        </a>
      </div>
    </div>
  );
}
