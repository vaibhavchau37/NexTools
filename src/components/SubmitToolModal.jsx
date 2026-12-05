import React, { useState } from 'react';
import { X, PlusCircle, CheckCircle2 } from 'lucide-react';
import { categories, pricingOptions } from '../data/tools';

export default function SubmitToolModal({ isOpen, onClose, onAddTool }) {
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    tagline: '',
    description: '',
    category: 'chatbots-assistants',
    pricing: 'Freemium',
    tags: '',
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.url.trim() || !formData.tagline.trim()) return;

    const cleanUrl = formData.url.startsWith('http')
      ? formData.url
      : `https://${formData.url}`;

    const newTool = {
      id: Date.now(),
      name: formData.name.trim(),
      tagline: formData.tagline.trim(),
      description: formData.description.trim() || formData.tagline.trim(),
      category: formData.category,
      tags: formData.tags
        ? formData.tags.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean)
        : ['ai', 'new'],
      pricing: formData.pricing,
      url: cleanUrl,
      logo: '',
      rating: 4.5,
      votes: 1,
      verified: false,
      featured: false,
      isNew: true,
      isTrending: false,
      dateAdded: new Date().toISOString().split('T')[0],
      bgColor: '#6366f1',
    };

    onAddTool(newTool);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        url: '',
        tagline: '',
        description: '',
        category: 'chatbots-assistants',
        pricing: 'Freemium',
        tags: '',
      });
      onClose();
    }, 1200);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth: 540 }} onClick={(e) => e.stopPropagation()}>
        <button
          className="icon-btn"
          onClick={onClose}
          style={{ position: 'absolute', top: 20, right: 20 }}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <CheckCircle2 size={54} color="#10b981" style={{ margin: '0 auto 14px' }} />
            <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '8px' }}>
              Tool Submitted!
            </h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Your AI tool has been added to the directory.
            </p>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              <PlusCircle size={22} color="var(--accent-primary)" />
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Submit an AI Tool</h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
              Share a new AI tool with the community. It will appear immediately in the directory.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-field">
                <label className="form-label">Tool Name *</label>
                <input
                  type="text"
                  required
                  className="form-input"
                  placeholder="e.g., SuperWriter AI"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label className="form-label">Website URL *</label>
                <input
                  type="text"
                  required
                  className="form-input"
                  placeholder="https://example.com"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label className="form-label">Short Tagline *</label>
                <input
                  type="text"
                  required
                  className="form-input"
                  placeholder="One-line summary of what it does"
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-field">
                  <label className="form-label">Category</label>
                  <select
                    className="form-input"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    {categories
                      .filter((c) => c.id !== 'all')
                      .map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.icon} {c.name}
                        </option>
                      ))}
                  </select>
                </div>

                <div className="form-field">
                  <label className="form-label">Pricing Model</label>
                  <select
                    className="form-input"
                    value={formData.pricing}
                    onChange={(e) => setFormData({ ...formData, pricing: e.target.value })}
                  >
                    {pricingOptions.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label className="form-label">Description</label>
                <textarea
                  rows={3}
                  className="form-input"
                  placeholder="Describe key features and use cases..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label className="form-label">Tags (comma separated)</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="writing, productivity, gpt"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
                <button type="button" className="btn-secondary" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Submit Tool
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
