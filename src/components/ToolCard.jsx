import React from 'react';
import {
  BadgeCheck,
  Bookmark,
  ExternalLink,
  Flame,
  Sparkles,
  Star,
  ThumbsUp,
  GitCompare,
  Check,
} from 'lucide-react';
import ToolLogo from './ToolLogo';
import { useFavorites } from '../context/AppContext';

export function getPricingBadgeClass(pricing) {
  switch (pricing) {
    case 'Free':
      return 'badge-free';
    case 'Freemium':
      return 'badge-freemium';
    case 'Paid':
      return 'badge-paid';
    case 'Open Source':
      return 'badge-opensource';
    default:
      return 'badge-neutral';
  }
}

export default function ToolCard({
  tool,
  viewMode = 'grid',
  isUpvoted,
  onToggleUpvote,
  onSelectTool,
  categoryName,
  isCompared,
  onToggleCompare,
  onSelectTag,
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(tool.id);

  if (viewMode === 'list') {
    return (
      <div className="tool-card tool-card-list">
        <div
          style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 1, cursor: 'pointer', minWidth: 0 }}
          onClick={() => onSelectTool(tool)}
        >
          <ToolLogo tool={tool} size={46} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="tool-title-row">
              <h3 className="tool-name">{tool.name}</h3>
              {tool.verified && <BadgeCheck size={15} color="#2563eb" title="Verified AI Tool" />}
              <span className={`badge ${getPricingBadgeClass(tool.pricing)}`}>{tool.pricing}</span>
              {tool.isNew && (
                <span className="badge badge-new">
                  <Sparkles size={10} /> New
                </span>
              )}
              {tool.isTrending && (
                <span className="badge badge-trending">
                  <Flame size={10} /> Trending
                </span>
              )}
            </div>
            <p className="tool-tagline" style={{ margin: '4px 0' }}>
              {tool.tagline}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              <span>{categoryName}</span>
              <span>•</span>
              <span className="tabular" style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', color: 'var(--amber)', fontWeight: 600 }}>
                <Star size={12} fill="currentColor" /> {tool.rating}
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          {onToggleCompare && (
            <button
              className={`compare-chip ${isCompared ? 'selected' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                onToggleCompare(tool);
              }}
              title="Compare side-by-side"
            >
              {isCompared ? <Check size={12} /> : <GitCompare size={12} />}
              <span>{isCompared ? 'Added' : 'Compare'}</span>
            </button>
          )}

          <button
            className={`upvote-btn ${isUpvoted ? 'upvoted' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleUpvote(tool.id);
            }}
            title="Upvote tool"
          >
            <ThumbsUp size={13} />
            <span>{(tool.votes + (isUpvoted ? 1 : 0)).toLocaleString()}</span>
          </button>

          <button
            className="icon-btn"
            style={{ width: 32, height: 32 }}
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(tool.id);
            }}
            title={saved ? 'Remove from saved' : 'Save tool'}
          >
            <Bookmark
              size={14}
              fill={saved ? 'var(--accent-primary)' : 'none'}
              color={saved ? 'var(--accent-primary)' : 'currentColor'}
            />
          </button>

          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="visit-btn"
            onClick={(e) => e.stopPropagation()}
          >
            Visit <ExternalLink size={12} />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="tool-card">
      <div>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px' }}>
          <div
            style={{ display: 'flex', alignItems: 'center', gap: '11px', cursor: 'pointer', minWidth: 0 }}
            onClick={() => onSelectTool(tool)}
          >
            <ToolLogo tool={tool} size={44} />
            <div style={{ minWidth: 0 }}>
              <div className="tool-title-row">
                <h3 className="tool-name">{tool.name}</h3>
                {tool.verified && <BadgeCheck size={15} color="#2563eb" title="Verified AI Tool" />}
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>{categoryName}</span>
                {tool.dateAdded && (
                  <>
                    <span>•</span>
                    <span className="tabular">{tool.dateAdded.slice(0, 7)}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <button
            className="icon-btn"
            style={{ width: 30, height: 30, flexShrink: 0 }}
            onClick={() => toggleFavorite(tool.id)}
            title={saved ? 'Remove from saved' : 'Save tool'}
            aria-label="Save tool"
          >
            <Bookmark
              size={14}
              fill={saved ? 'var(--accent-primary)' : 'none'}
              color={saved ? 'var(--accent-primary)' : 'currentColor'}
            />
          </button>
        </div>

        <p
          className="tool-tagline"
          style={{ cursor: 'pointer' }}
          onClick={() => onSelectTool(tool)}
        >
          {tool.tagline}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '12px' }}>
          <span className={`badge ${getPricingBadgeClass(tool.pricing)}`}>{tool.pricing}</span>
          {tool.isNew && (
            <span className="badge badge-new">
              <Sparkles size={10} /> New
            </span>
          )}
          {tool.isTrending && (
            <span className="badge badge-trending">
              <Flame size={10} /> Trending
            </span>
          )}
          {tool.tags.slice(0, 2).map((tag) => (
            <button
              key={tag}
              className="badge badge-neutral"
              style={{ cursor: 'pointer' }}
              onClick={(e) => {
                e.stopPropagation();
                onSelectTag && onSelectTag(tag);
              }}
              title={`Filter by #${tag}`}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      <div className="tool-card-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            className={`upvote-btn ${isUpvoted ? 'upvoted' : ''}`}
            onClick={() => onToggleUpvote(tool.id)}
            title="Upvote tool"
          >
            <ThumbsUp size={13} />
            <span>{(tool.votes + (isUpvoted ? 1 : 0)).toLocaleString()}</span>
          </button>

          <span
            className="tabular"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3px',
              fontSize: '0.78rem',
              fontWeight: 600,
              color: 'var(--text-secondary)',
            }}
          >
            <Star size={13} fill="#f59e0b" color="#f59e0b" />
            {tool.rating}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {onToggleCompare && (
            <button
              className={`compare-chip ${isCompared ? 'selected' : ''}`}
              onClick={() => onToggleCompare(tool)}
              title="Compare side-by-side"
            >
              {isCompared ? <Check size={11} /> : <GitCompare size={11} />}
            </button>
          )}
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="visit-btn"
          >
            Visit <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}
