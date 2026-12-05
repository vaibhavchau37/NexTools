import React, { useEffect } from 'react';
import {
  BadgeCheck,
  Bookmark,
  Calendar,
  ExternalLink,
  Flame,
  Share2,
  Sparkles,
  Star,
  ThumbsUp,
  X,
} from 'lucide-react';
import ToolLogo from './ToolLogo';
import { getPricingBadgeClass } from './ToolCard';
import { useFavorites } from '../context/AppContext';

export default function ToolDetailModal({
  tool,
  onClose,
  isUpvoted,
  onToggleUpvote,
  categoryName,
  similarTools,
  onSelectTool,
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!tool) return null;

  const saved = isFavorite(tool.id);

  const handleShare = () => {
    navigator.clipboard?.writeText(tool.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          className="icon-btn"
          onClick={onClose}
          style={{ position: 'absolute', top: 20, right: 20 }}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px', paddingRight: '42px' }}>
          <ToolLogo tool={tool} size={68} />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{tool.name}</h2>
              {tool.verified && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: '#3b82f6',
                    background: 'rgba(59, 130, 246, 0.1)',
                    padding: '2px 8px',
                    borderRadius: '999px',
                  }}
                >
                  <BadgeCheck size={14} /> Verified
                </span>
              )}
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '4px' }}>
              {tool.tagline}
            </p>
          </div>
        </div>

        <div className="tool-badges" style={{ marginBottom: '20px' }}>
          <span className={`badge ${getPricingBadgeClass(tool.pricing)}`}>{tool.pricing}</span>
          <span className="badge badge-neutral">{categoryName}</span>
          {tool.isNew && (
            <span className="badge badge-new">
              <Sparkles size={11} /> New
            </span>
          )}
          {tool.isTrending && (
            <span className="badge badge-trending">
              <Flame size={11} /> Trending
            </span>
          )}
          <span className="badge badge-neutral">
            <Star size={12} fill="#f59e0b" color="#f59e0b" /> {tool.rating} / 5.0
          </span>
          <span className="badge badge-neutral">
            <Calendar size={12} /> Added {tool.dateAdded}
          </span>
        </div>

        <div
          style={{
            padding: '18px',
            borderRadius: '14px',
            background: 'var(--bg-primary)',
            border: '1px solid var(--border-color)',
            marginBottom: '20px',
          }}
        >
          <h4 style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '8px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            About {tool.name}
          </h4>
          <p style={{ fontSize: '0.96rem', lineHeight: 1.65, color: 'var(--text-primary)' }}>
            {tool.description}
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
          {tool.tags.map((tag) => (
            <span key={tag} className="badge badge-neutral" style={{ fontSize: '0.78rem', padding: '5px 11px' }}>
              #{tag}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '20px', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              className={`upvote-btn ${isUpvoted ? 'upvoted' : ''}`}
              style={{ padding: '9px 14px', fontSize: '0.88rem' }}
              onClick={() => onToggleUpvote(tool.id)}
            >
              <ThumbsUp size={16} />
              <span>Upvote ({(tool.votes + (isUpvoted ? 1 : 0)).toLocaleString()})</span>
            </button>

            <button
              className="btn-secondary"
              onClick={() => toggleFavorite(tool.id)}
            >
              <Bookmark
                size={16}
                fill={saved ? 'var(--accent-primary)' : 'none'}
                color={saved ? 'var(--accent-primary)' : 'currentColor'}
              />
              {saved ? 'Saved' : 'Save'}
            </button>

            <button className="btn-secondary" onClick={handleShare}>
              <Share2 size={16} />
              {copied ? 'Link Copied!' : 'Share'}
            </button>
          </div>

          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Visit Website <ExternalLink size={16} />
          </a>
        </div>

        {similarTools && similarTools.length > 0 && (
          <div style={{ marginTop: '20px' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '12px' }}>
              Similar AI Tools
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '10px' }}>
              {similarTools.map((sim) => (
                <button
                  key={sim.id}
                  className="featured-mini-card"
                  style={{ padding: '10px' }}
                  onClick={() => onSelectTool(sim)}
                >
                  <ToolLogo tool={sim} size={36} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.85rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {sim.name}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {sim.pricing}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
