import React from 'react';
import { Trophy, Bookmark, Plus, Sun, Moon, Compass, Layers, Search, Cpu, Globe, ShieldCheck, Bot, Gift } from 'lucide-react';
import { useTheme, useFavorites } from '../context/AppContext';

export default function Header({ activeTab, setActiveTab, onOpenSubmit, onOpenCommand, onOpenAdmin, pendingCount = 0, lang, setLang }) {
  const { isDark, toggleTheme } = useTheme();
  const { favorites } = useFavorites();
  const isFr = lang === 'fr';

  return (
    <header className="site-header">
      <div className="container header-inner">
        <button className="brand" onClick={() => setActiveTab('directory')}>
          <div className="brand-mark">AI</div>
          <span>AIExplore</span>
          <span className="brand-tag">INDEX</span>
        </button>

        <nav className="nav-links">
          <button
            className={`nav-link ${activeTab === 'directory' ? 'active' : ''}`}
            onClick={() => setActiveTab('directory')}
          >
            <Compass size={15} />
            {isFr ? 'Liste Ultime' : 'Ultimate List'}
          </button>
          <button
            className={`nav-link ${activeTab === 'free' ? 'active' : ''}`}
            onClick={() => setActiveTab('free')}
          >
            <Gift size={15} />
            {isFr ? 'IA Gratuites' : 'Free AI'}
          </button>
          <button
            className={`nav-link ${activeTab === 'agents' ? 'active' : ''}`}
            onClick={() => setActiveTab('agents')}
          >
            <Bot size={15} />
            {isFr ? 'Agents & GPTs' : 'Agents & GPTs'}
          </button>
          <button
            className={`nav-link ${activeTab === 'top' ? 'active' : ''}`}
            onClick={() => setActiveTab('top')}
          >
            <Trophy size={15} />
            {isFr ? 'Top 100' : 'Top 100'}
          </button>
          <button
            className={`nav-link ${activeTab === 'resources' ? 'active' : ''}`}
            onClick={() => setActiveTab('resources')}
          >
            <Cpu size={15} />
            {isFr ? 'LLM & Actus' : 'LLM & News'}
          </button>
          <button
            className={`nav-link ${activeTab === 'stacks' ? 'active' : ''}`}
            onClick={() => setActiveTab('stacks')}
          >
            <Layers size={15} />
            {isFr ? 'Prompts' : 'Prompts & Stacks'}
          </button>
          <button
            className={`nav-link ${activeTab === 'favorites' ? 'active' : ''}`}
            onClick={() => setActiveTab('favorites')}
          >
            <Bookmark size={15} />
            {isFr ? 'Favoris' : 'Saved'}
            {favorites.length > 0 && (
              <span className="category-count">({favorites.length})</span>
            )}
          </button>
        </nav>

        <div className="header-actions">
          <button className="kbd-trigger" onClick={onOpenCommand} title="Quick search">
            <Search size={13} />
            <span>{isFr ? 'Recherche' : 'Quick jump'}</span>
            <span className="kbd-key">⌘K</span>
          </button>

          <button
            className="btn-secondary"
            style={{ height: 34, padding: '0 9px', fontSize: '0.76rem', fontWeight: 700 }}
            onClick={() => setLang((l) => (l === 'en' ? 'fr' : 'en'))}
            title="Switch language (EN / FR)"
          >
            <Globe size={13} />
            {lang.toUpperCase()}
          </button>

          <button
            className="icon-btn"
            onClick={onOpenAdmin}
            title="Admin Approval Panel"
            style={{ position: 'relative' }}
          >
            <ShieldCheck size={16} />
            {pendingCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: -4,
                  right: -4,
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  background: 'var(--rose)',
                  color: '#fff',
                  fontSize: '0.65rem',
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
            className="icon-btn"
            onClick={toggleTheme}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button className="btn-primary" onClick={onOpenSubmit}>
            <Plus size={15} />
            <span>{isFr ? 'Soumettre' : 'Submit AI'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
