import React, { useState } from 'react';
import { Sparkles, Mail, Check } from 'lucide-react';

export default function Footer({ onSelectCategory, onOpenSubmit, setActiveTab }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="container">
      {/* Newsletter */}
      <div className="newsletter-box">
        <div style={{ maxWidth: '520px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <Mail size={20} color="var(--accent-primary)" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
              Stay ahead of AI trends
            </h3>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Get a weekly digest of the top new AI tools, verified updates, and hand-picked prompts.
          </p>
        </div>

        {subscribed ? (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--success)', fontWeight: 600 }}>
            <Check size={18} /> Thanks for subscribing!
          </div>
        ) : (
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              required
              className="newsletter-input"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="btn-primary">
              Subscribe
            </button>
          </form>
        )}
      </div>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: '10px', color: 'var(--text-primary)' }}>
              <div className="brand-icon" style={{ width: 30, height: 30 }}>
                <Sparkles size={16} />
              </div>
              <span>AIExplore</span>
            </div>
            <p style={{ lineHeight: 1.6 }}>
              Your ultimate curated directory of the best AI tools, software, and platforms across every industry.
            </p>
          </div>

          <div>
            <div className="footer-title">Explore</div>
            <div className="footer-links">
              <button onClick={() => { setActiveTab('directory'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                All AI Tools
              </button>
              <button onClick={() => { setActiveTab('top'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                Top Ranked Leaderboard
              </button>
              <button onClick={() => { setActiveTab('favorites'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                Saved Favorites
              </button>
              <button onClick={onOpenSubmit}>Submit an AI Tool</button>
            </div>
          </div>

          <div>
            <div className="footer-title">Popular Categories</div>
            <div className="footer-links">
              <button onClick={() => { setActiveTab('directory'); onSelectCategory('chatbots-assistants'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                Chatbots & Assistants
              </button>
              <button onClick={() => { setActiveTab('directory'); onSelectCategory('image-art'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                AI Art & Images
              </button>
              <button onClick={() => { setActiveTab('directory'); onSelectCategory('video-audio'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                Video & Audio
              </button>
              <button onClick={() => { setActiveTab('directory'); onSelectCategory('code-dev'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                Code & Dev
              </button>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
          <span>© {new Date().getFullYear()} AIExplore Directory. Built with React & Vite.</span>
          <span>60+ Verified AI Tools • Daily Curated</span>
        </div>
      </footer>
    </div>
  );
}
