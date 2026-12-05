import React from 'react';
import {
  CheckSquare,
  BookOpen,
  Tag,
  Search,
  Sun,
  Moon,
  ShieldCheck,
  Plus,
  Globe,
  ChevronRight,
} from 'lucide-react';
import { useTheme } from '../context/AppContext';

export default function TopBar({
  freeMode,
  setFreeMode,
  activeTab,
  setActiveTab,
  onOpenCommand,
  onOpenSubmit,
  onOpenAdmin,
  pendingCount = 0,
  savedCount = 0,
  karma = 0,
  lang,
  setLang,
}) {
  const { isDark, toggleTheme } = useTheme();
  const isFr = lang === 'fr';

  return (
    <header className={`taaft-topbar ${freeMode ? 'free-mode' : ''}`}>
      <div className="topbar-left">
        <button
          onClick={() => setActiveTab('directory')}
          style={{
            width: 30,
            height: 30,
            borderRadius: 8,
            background: 'rgba(255,255,255,0.14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 900,
            fontSize: '0.82rem',
            color: '#fff',
          }}
          title="AIExplore Home"
        >
          AI
        </button>

        <button
          className="free-mode-toggle"
          onClick={() => setFreeMode((f) => !f)}
          title="Toggle Free AI Mode"
        >
          <ChevronRight size={14} style={{ opacity: 0.7 }} />
          <span>{isFr ? 'Mode Gratuit' : 'Free mode'}</span>
          <span className={`toggle-track ${freeMode ? 'on' : ''}`}>
            <span className="toggle-thumb" />
          </span>
        </button>
      </div>

      <div className="topbar-center">
        <button
          className={`topbar-pill ${activeTab === 'directory' ? 'active' : ''}`}
          onClick={() => setActiveTab('directory')}
        >
          <CheckSquare size={14} color="#34d399" />
          <span>{isFr ? 'Tâches' : 'Tasks'}</span>
        </button>
        <button
          className={`topbar-pill ${activeTab === 'stacks' ? 'active' : ''}`}
          onClick={() => setActiveTab('stacks')}
        >
          <BookOpen size={14} color="#fbbf24" />
          <span>{isFr ? 'Prompts' : 'Prompts'}</span>
        </button>
        <button
          className={`topbar-pill ${activeTab === 'free' ? 'active' : ''}`}
          onClick={() => setActiveTab('free')}
        >
          <Tag size={14} color="#f87171" />
          <span>{isFr ? 'Offres / Gratuit' : 'Free & Deals'}</span>
        </button>
        <button className="topbar-pill" onClick={onOpenCommand}>
          <Search size={14} />
          <span>{isFr ? 'Rechercher' : 'Search'}</span>
          <span className="kbd-key" style={{ background: 'rgba(255,255,255,0.12)', border: 'none', color: '#fff', padding: '1px 5px', borderRadius: 4, fontSize: '0.7rem' }}>
            ⌘ + K
          </span>
        </button>
      </div>

      <div className="topbar-right">
        <button
          className="topbar-pill"
          style={{ height: 32, padding: '0 9px', fontSize: '0.75rem', fontWeight: 700 }}
          onClick={() => setLang((l) => (l === 'en' ? 'fr' : 'en'))}
          title="Switch Language (EN / FR)"
        >
          <Globe size={13} />
          {lang.toUpperCase()}
        </button>

        <button
          className="topbar-icon-btn"
          onClick={onOpenAdmin}
          title="Admin Approval Panel"
        >
          <ShieldCheck size={15} />
          {pendingCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: -4,
                right: -4,
                width: 15,
                height: 15,
                borderRadius: '50%',
                background: '#ef4444',
                color: '#fff',
                fontSize: '0.62rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {pendingCount}
            </span>
          )}
        </button>

        <button
          className="topbar-icon-btn"
          onClick={toggleTheme}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        <button
          className="topbar-pill"
          style={{ background: 'rgba(255,255,255,0.14)', fontWeight: 600 }}
          onClick={onOpenSubmit}
        >
          <Plus size={14} />
          <span>{isFr ? 'Publier' : 'Launch'}</span>
        </button>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.74rem',
            color: 'rgba(255,255,255,0.8)',
            paddingLeft: '4px',
          }}
          className="tabular"
          title="Your saved tools & upvote karma"
        >
          <span>🛠️ {savedCount} tools</span>
          <span>🙏 {karma} karma</span>
        </div>
      </div>
    </header>
  );
}
