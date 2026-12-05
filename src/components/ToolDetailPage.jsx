import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Bookmark,
  Calendar,
  CheckCircle2,
  ExternalLink,
  GitCompare,
  Check,
  MessageSquare,
  Share2,
  Star,
  ThumbsUp,
  XCircle,
  Clock,
} from 'lucide-react';
import ToolLogo from './ToolLogo';
import { getPricingBadgeClass } from './ToolCard';
import { useFavorites } from '../context/AppContext';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export default function ToolDetailPage({
  tool,
  onBack,
  isUpvoted,
  onToggleUpvote,
  categoryName,
  onSelectCategory,
  onSelectTag,
  similarTools,
  onSelectTool,
  isCompared,
  onToggleCompare,
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [copied, setCopied] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [newRating, setNewRating] = useState(5);
  const [newAuthor, setNewAuthor] = useState('');
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (!tool) return;

    const fallbackReview = [
      {
        id: 'r1',
        author: 'Alex M.',
        rating: 5,
        date: '2 weeks ago',
        comment: `Super helpful for ${categoryName.toLowerCase()} workflows. Fast and easy to get started.`,
      },
    ];

    if (isSupabaseConfigured && supabase) {
      supabase.rpc('increment_tool_view', { tool_id: tool.id }).then(() => {});
      supabase
        .from('tool_reviews')
        .select('*')
        .eq('tool_id', tool.id)
        .order('created_at', { ascending: false })
        .then(({ data }) => {
          if (data && data.length > 0) {
            setReviews(
              data.map((r) => ({
                id: r.id,
                author: r.author,
                rating: r.rating,
                date: new Date(r.created_at).toLocaleDateString(),
                comment: r.comment,
              }))
            );
          } else {
            setReviews(fallbackReview);
          }
        });
    } else {
      const saved = localStorage.getItem(`reviews_${tool.id}`);
      setReviews(saved ? JSON.parse(saved) : fallbackReview);
    }
  }, [tool, categoryName]);

  if (!tool) return null;

  const saved = isFavorite(tool.id);

  const handleShare = () => {
    navigator.clipboard?.writeText(tool.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    const authorName = newAuthor.trim() || 'Community Member';
    const commentText = newComment.trim();
    const entry = {
      id: Date.now().toString(),
      author: authorName,
      rating: newRating,
      date: 'Just now',
      comment: commentText,
    };
    const updated = [entry, ...reviews];
    setReviews(updated);
    if (isSupabaseConfigured && supabase) {
      await supabase.from('tool_reviews').insert({
        tool_id: tool.id,
        author: authorName,
        rating: newRating,
        comment: commentText,
      });
    } else {
      localStorage.setItem(`reviews_${tool.id}`, JSON.stringify(updated));
    }
    setNewAuthor('');
    setNewComment('');
    setNewRating(5);
  };

  const pros = [
    tool.pricing === 'Free' || tool.pricing === 'Open Source'
      ? `100% ${tool.pricing} access with no upfront cost`
      : `${tool.pricing} tier available to test core features`,
    tool.verified ? 'Human-verified listing with active official website' : 'Newly indexed emerging AI tool',
    `Specialized for ${categoryName} workflows`,
  ];

  const cons = [
    tool.pricing === 'Paid'
      ? 'Requires a paid subscription for full access'
      : 'Advanced or high-volume usage may have rate limits',
    'AI outputs should be reviewed for accuracy on critical tasks',
  ];

  return (
    <div style={{ padding: '10px 0 40px' }}>
      {/* Breadcrumb + Back */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '18px' }}>
        <button className="btn-secondary" onClick={onBack}>
          <ArrowLeft size={14} /> Back to Directory
        </button>

        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button onClick={onBack} style={{ color: 'var(--text-secondary)' }}>Home</button>
          <span>/</span>
          <button
            onClick={() => {
              onSelectCategory(tool.category);
              onBack();
            }}
            style={{ color: 'var(--text-secondary)' }}
          >
            {categoryName}
          </button>
          <span>/</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{tool.name}</span>
        </div>
      </div>

      {/* Main Hero Card */}
      <div
        style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: '14px',
          padding: '24px',
          marginBottom: '20px',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '20px', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', flex: 1, minWidth: 260 }}>
            <ToolLogo tool={tool} size={68} />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '1.65rem', fontWeight: 800, letterSpacing: '-0.02em' }}>{tool.name}</h1>
                {tool.verified && (
                  <span className="badge badge-freemium" style={{ fontSize: '0.74rem' }}>
                    <BadgeCheck size={13} /> Verified
                  </span>
                )}
                <span className={`badge ${getPricingBadgeClass(tool.pricing)}`}>{tool.pricing}</span>
                {tool.isNew && <span className="badge badge-new">New</span>}
              </div>

              <p style={{ fontSize: '0.98rem', color: 'var(--text-secondary)', margin: '6px 0 12px' }}>
                {tool.tagline}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                <button
                  className="row-task-pill"
                  onClick={() => {
                    onSelectCategory(tool.category);
                    onBack();
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-primary)' }} />
                  <span>{categoryName}</span>
                </button>

                <span className="badge badge-neutral tabular">
                  <Star size={12} fill="#f59e0b" color="#f59e0b" /> {tool.rating} / 5.0
                </span>

                <span className="badge badge-neutral tabular">
                  <Calendar size={12} /> Released {tool.dateAdded}
                </span>
              </div>
            </div>
          </div>

          {/* Primary CTA & Quick Actions */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ height: 38, padding: '0 18px' }}
            >
              Use {tool.name} <ExternalLink size={15} />
            </a>

            <button
              className={`upvote-btn ${isUpvoted ? 'upvoted' : ''}`}
              style={{ height: 38, padding: '0 12px' }}
              onClick={() => onToggleUpvote(tool.id)}
            >
              <ThumbsUp size={14} />
              <span>{(tool.votes + (isUpvoted ? 1 : 0)).toLocaleString()}</span>
            </button>

            <button
              className={`bookmark-pill ${saved ? 'saved' : ''}`}
              style={{ height: 38 }}
              onClick={() => toggleFavorite(tool.id)}
            >
              <Bookmark size={14} fill={saved ? 'currentColor' : 'none'} />
              <span>{saved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              className={`compare-chip ${isCompared ? 'selected' : ''}`}
              style={{ height: 38, padding: '0 12px' }}
              onClick={() => onToggleCompare(tool)}
            >
              {isCompared ? <Check size={14} /> : <GitCompare size={14} />}
              <span>{isCompared ? 'In Compare' : 'Compare'}</span>
            </button>

            <button className="btn-secondary" style={{ height: 38 }} onClick={handleShare}>
              <Share2 size={14} />
              <span>{copied ? 'Copied!' : 'Share'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2-Column Content Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '18px' }}>
        {/* Left Column: Overview + Pros/Cons + Reviews */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {/* Overview */}
          <section className="stack-card">
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '10px' }}>
              About {tool.name}
            </h2>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '14px' }}>
              {tool.description}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {tool.tags.map((tag) => (
                <button
                  key={tag}
                  className="badge badge-neutral"
                  style={{ cursor: 'pointer', padding: '4px 10px' }}
                  onClick={() => {
                    onSelectTag(tag);
                    onBack();
                  }}
                >
                  #{tag}
                </button>
              ))}
            </div>
          </section>

          {/* Pros & Cons */}
          <section className="stack-card">
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '12px' }}>
              Pros & Cons
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--emerald)', marginBottom: '8px', textTransform: 'uppercase' }}>
                  Pros
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {pros.map((p, i) => (
                    <div key={i} style={{ display: 'flex', gap: '6px', alignItems: 'flex-start' }}>
                      <CheckCircle2 size={15} color="var(--emerald)" style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--rose)', marginBottom: '8px', textTransform: 'uppercase' }}>
                  Cons
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {cons.map((c, i) => (
                    <div key={i} style={{ display: 'flex', gap: '6px', alignItems: 'flex-start' }}>
                      <XCircle size={15} color="var(--rose)" style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* User Reviews */}
          <section className="stack-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <MessageSquare size={17} color="var(--accent-primary)" />
              <h2 style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                Community Reviews ({reviews.length})
              </h2>
            </div>

            <form onSubmit={handleAddReview} style={{ marginBottom: '18px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
                <input
                  type="text"
                  className="form-input"
                  style={{ flex: 1, minWidth: 160 }}
                  placeholder="Your name (optional)"
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                />
                <select
                  className="form-input"
                  style={{ width: 130 }}
                  value={newRating}
                  onChange={(e) => setNewRating(Number(e.target.value))}
                >
                  <option value={5}>★★★★★ (5)</option>
                  <option value={4}>★★★★☆ (4)</option>
                  <option value={3}>★★★☆☆ (3)</option>
                  <option value={2}>★★☆☆☆ (2)</option>
                  <option value={1}>★☆☆☆☆ (1)</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="text"
                  required
                  className="form-input"
                  placeholder={`Share your experience with ${tool.name}...`}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                />
                <button type="submit" className="btn-primary" style={{ height: 38, flexShrink: 0 }}>
                  Post Review
                </button>
              </div>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  style={{
                    padding: '12px',
                    borderRadius: '8px',
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '0.8rem' }}>
                    <span style={{ fontWeight: 700 }}>{rev.author}</span>
                    <span style={{ color: 'var(--amber)' }}>{'★'.repeat(rev.rating)}</span>
                  </div>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{rev.comment}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Release Timeline + Best Alternatives */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <section className="stack-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <Clock size={16} color="var(--accent-primary)" />
              <h2 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Release & Indexing Timeline</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Indexed in Directory</span>
                <span className="tabular" style={{ fontWeight: 600 }}>{tool.dateAdded}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Verification Status</span>
                <span style={{ fontWeight: 600, color: tool.verified ? 'var(--emerald)' : 'var(--text-muted)' }}>
                  {tool.verified ? 'Verified' : 'Community Listed'}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Pricing Model</span>
                <span style={{ fontWeight: 600 }}>{tool.pricing}</span>
              </div>
            </div>
          </section>

          <section className="stack-card">
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '12px' }}>
              Best Alternatives to {tool.name}
            </h2>
            {similarTools.length === 0 ? (
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No alternatives found in this category.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {similarTools.map((alt) => (
                  <button
                    key={alt.id}
                    onClick={() => onSelectTool(alt)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px',
                      borderRadius: '10px',
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--border-color)',
                      textAlign: 'left',
                    }}
                  >
                    <ToolLogo tool={alt} size={36} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.88rem' }}>{alt.name}</span>
                        <span className={`badge ${getPricingBadgeClass(alt.pricing)}`}>{alt.pricing}</span>
                      </div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {alt.tagline}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
