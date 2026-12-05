import React, { useState } from 'react';
import { ShieldCheck, Check, Trash2, BadgeCheck, X, Lock, ExternalLink } from 'lucide-react';
import ToolLogo from './ToolLogo';
import { getPricingBadgeClass } from './ToolCard';

const ADMIN_PIN = import.meta.env.VITE_ADMIN_PIN || 'admin123';

export default function AdminModal({
  isOpen,
  onClose,
  allTools,
  onApproveTool,
  onToggleVerify,
  onDeleteTool,
  isLiveDb,
}) {
  const [pin, setPin] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const pendingTools = allTools.filter((t) => t.status === 'pending');
  const approvedTools = allTools.filter((t) => t.status !== 'pending');

  const handleUnlock = (e) => {
    e.preventDefault();
    if (pin === ADMIN_PIN) {
      setUnlocked(true);
      setError('');
    } else {
      setError('Incorrect admin PIN.');
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth: 740 }} onClick={(e) => e.stopPropagation()}>
        <button
          className="icon-btn"
          onClick={onClose}
          style={{ position: 'absolute', top: 20, right: 20 }}
          aria-label="Close admin panel"
        >
          <X size={18} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <ShieldCheck size={22} color="var(--accent-primary)" />
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Admin Approval Panel</h2>
          <span className={`badge ${isLiveDb ? 'badge-free' : 'badge-neutral'}`}>
            {isLiveDb ? '● Supabase Live' : 'Local Mode'}
          </span>
        </div>

        {!unlocked ? (
          <form onSubmit={handleUnlock} style={{ marginTop: '20px', maxWidth: 340 }}>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              Enter your admin PIN to approve pending submissions and manage verification badges.
            </p>
            <div className="form-field">
              <label className="form-label">Admin PIN</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="password"
                  className="form-input"
                  placeholder="Enter PIN (default: admin123)"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  autoFocus
                />
                <button type="submit" className="btn-primary" style={{ height: 38 }}>
                  <Lock size={14} /> Unlock
                </button>
              </div>
              {error && (
                <div style={{ color: 'var(--rose)', fontSize: '0.78rem', marginTop: '6px' }}>
                  {error}
                </div>
              )}
            </div>
          </form>
        ) : (
          <div style={{ marginTop: '16px' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '10px' }}>
              Pending Submissions ({pendingTools.length})
            </h3>

            {pendingTools.length === 0 ? (
              <div
                style={{
                  padding: '20px',
                  borderRadius: '10px',
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-muted)',
                  fontSize: '0.86rem',
                  marginBottom: '20px',
                }}
              >
                No pending tools waiting for approval.
              </div>
            ) : (
              <div
                style={{
                  border: '1px solid var(--border-color)',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  marginBottom: '24px',
                }}
              >
                {pendingTools.map((tool) => (
                  <div key={tool.id} className="directory-row">
                    <div className="directory-row-main">
                      <ToolLogo tool={tool} size={34} />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontWeight: 700, fontSize: '0.88rem' }}>{tool.name}</span>
                          <span className={`badge ${getPricingBadgeClass(tool.pricing)}`}>{tool.pricing}</span>
                          <a href={tool.url} target="_blank" rel="noopener noreferrer" title="Open URL">
                            <ExternalLink size={12} color="var(--text-muted)" />
                          </a>
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                          {tool.tagline}
                        </div>
                      </div>
                    </div>

                    <div className="directory-row-actions">
                      <button
                        className="btn-accent"
                        style={{ height: 28, padding: '0 10px', fontSize: '0.76rem' }}
                        onClick={() => onApproveTool(tool.id)}
                      >
                        <Check size={13} /> Approve
                      </button>
                      <button
                        className="icon-btn"
                        style={{ width: 28, height: 28, color: 'var(--rose)' }}
                        onClick={() => onDeleteTool(tool.id)}
                        title="Reject & Delete"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '10px' }}>
              Recently Approved ({approvedTools.slice(0, 8).length} shown)
            </h3>
            <div
              style={{
                border: '1px solid var(--border-color)',
                borderRadius: '10px',
                overflow: 'hidden',
                maxHeight: 240,
                overflowY: 'auto',
              }}
            >
              {approvedTools.slice(0, 8).map((tool) => (
                <div key={tool.id} className="directory-row">
                  <div className="directory-row-main">
                    <ToolLogo tool={tool} size={28} />
                    <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{tool.name}</span>
                  </div>
                  <div className="directory-row-actions">
                    <button
                      className={`compare-chip ${tool.verified ? 'selected' : ''}`}
                      onClick={() => onToggleVerify(tool.id, !tool.verified)}
                    >
                      <BadgeCheck size={12} />
                      {tool.verified ? 'Verified' : 'Verify'}
                    </button>
                    <button
                      className="icon-btn"
                      style={{ width: 28, height: 28, color: 'var(--rose)' }}
                      onClick={() => onDeleteTool(tool.id)}
                      title="Delete tool"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
