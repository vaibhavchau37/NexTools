import React, { useEffect } from 'react';
import { X, BadgeCheck, Star, ExternalLink } from 'lucide-react';
import ToolLogo from './ToolLogo';
import { getPricingBadgeClass } from './ToolCard';

export default function CompareModal({ tools, isOpen, onClose, getCategoryName }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || tools.length === 0) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth: 880 }} onClick={(e) => e.stopPropagation()}>
        <button
          className="icon-btn"
          onClick={onClose}
          style={{ position: 'absolute', top: 20, right: 20 }}
          aria-label="Close comparison"
        >
          <X size={18} />
        </button>

        <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '4px' }}>
          Side-by-Side Comparison
        </h2>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '18px' }}>
          Comparing {tools.length} AI tools across pricing, community votes, and capabilities.
        </p>

        <div style={{ overflowX: 'auto' }}>
          <table className="compare-table">
            <thead>
              <tr>
                <th>Tool</th>
                {tools.map((t) => (
                  <td key={t.id} style={{ minWidth: 190 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <ToolLogo tool={t} size={38} />
                      <div>
                        <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                          {t.name}
                          {t.verified && <BadgeCheck size={14} color="#2563eb" />}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {getCategoryName(t.category)}
                        </div>
                      </div>
                    </div>
                  </td>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Pricing</th>
                {tools.map((t) => (
                  <td key={t.id}>
                    <span className={`badge ${getPricingBadgeClass(t.pricing)}`}>{t.pricing}</span>
                  </td>
                ))}
              </tr>
              <tr>
                <th>Rating</th>
                {tools.map((t) => (
                  <td key={t.id} className="tabular" style={{ fontWeight: 600 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Star size={14} fill="#f59e0b" color="#f59e0b" /> {t.rating} / 5.0
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <th>Community Votes</th>
                {tools.map((t) => (
                  <td key={t.id} className="tabular" style={{ fontWeight: 600 }}>
                    {t.votes.toLocaleString()}
                  </td>
                ))}
              </tr>
              <tr>
                <th>Summary</th>
                {tools.map((t) => (
                  <td key={t.id} style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                    {t.tagline}
                  </td>
                ))}
              </tr>
              <tr>
                <th>Tags</th>
                {tools.map((t) => (
                  <td key={t.id}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                      {t.tags.map((tag) => (
                        <span key={tag} className="badge badge-neutral">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <th>Link</th>
                {tools.map((t) => (
                  <td key={t.id}>
                    <a
                      href={t.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="visit-btn"
                    >
                      Visit {t.name} <ExternalLink size={12} />
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
