import React from 'react';
import {
  Home,
  Search,
  Tag,
  BarChart2,
  CheckSquare,
  Wrench,
  Bot,
  Cpu,
  BookOpen,
  Bookmark,
  Plus,
  MapPin,
} from 'lucide-react';
import { useFavorites } from '../context/AppContext';

export default function Sidebar({
  activeTab,
  setActiveTab,
  viewMode,
  setViewMode,
  onOpenCommand,
  onOpenSubmit,
  lang,
}) {
  const { favorites } = useFavorites();
  const isFr = lang === 'fr';

  return (
    <aside className="taaft-sidebar">
      <button
        className={`sidebar-item ${activeTab === 'directory' && viewMode !== 'ultimate' ? 'active' : ''}`}
        onClick={() => {
          setActiveTab('directory');
          setViewMode('feed');
        }}
      >
        <Home size={18} style={{ flexShrink: 0 }} />
        <span className="sidebar-label">{isFr ? 'Accueil' : 'Home'}</span>
      </button>

      <button className="sidebar-item" onClick={onOpenCommand}>
        <Search size={18} style={{ flexShrink: 0 }} />
        <span className="sidebar-label">{isFr ? 'Recherche' : 'Search'}</span>
      </button>

      <button
        className={`sidebar-item ${activeTab === 'free' ? 'active' : ''}`}
        onClick={() => setActiveTab('free')}
      >
        <Tag size={18} style={{ flexShrink: 0 }} />
        <span className="sidebar-label">{isFr ? 'IA Gratuites' : 'Free AI'}</span>
      </button>

      <button
        className={`sidebar-item ${activeTab === 'top' ? 'active' : ''}`}
        onClick={() => setActiveTab('top')}
      >
        <BarChart2 size={18} style={{ flexShrink: 0 }} />
        <span className="sidebar-label">{isFr ? 'Classement' : 'Leaderboard'}</span>
      </button>

      <button
        className={`sidebar-item ${activeTab === 'directory' && viewMode === 'ultimate' ? 'active' : ''}`}
        onClick={() => {
          setActiveTab('directory');
          setViewMode('ultimate');
        }}
      >
        <CheckSquare size={18} style={{ flexShrink: 0 }} />
        <span className="sidebar-label">{isFr ? 'Catégories' : 'Categories'}</span>
      </button>

      <button
        className={`sidebar-item ${activeTab === 'stacks' ? 'active' : ''}`}
        onClick={() => setActiveTab('stacks')}
      >
        <Wrench size={18} style={{ flexShrink: 0 }} />
        <span className="sidebar-label">
          <span>{isFr ? 'Stacks IA' : 'Mini tools'}</span>
          <span className="hot-badge">HOT</span>
        </span>
      </button>

      <button
        className={`sidebar-item ${activeTab === 'agents' ? 'active' : ''}`}
        onClick={() => setActiveTab('agents')}
      >
        <Bot size={18} style={{ flexShrink: 0 }} />
        <span className="sidebar-label">{isFr ? 'Agents & GPTs' : 'Agents & GPTs'}</span>
      </button>

      <button
        className={`sidebar-item ${activeTab === 'map' ? 'active' : ''}`}
        onClick={() => setActiveTab('map')}
      >
        <MapPin size={18} style={{ flexShrink: 0 }} />
        <span className="sidebar-label">{isFr ? 'Carte IA' : 'Map'}</span>
      </button>

      <button
        className={`sidebar-item ${activeTab === 'resources' ? 'active' : ''}`}
        onClick={() => setActiveTab('resources')}
      >
        <Cpu size={18} style={{ flexShrink: 0 }} />
        <span className="sidebar-label">{isFr ? 'LLM & Actus' : 'LLM & News'}</span>
      </button>

      <button
        className={`sidebar-item ${activeTab === 'stacks' ? 'active' : ''}`}
        onClick={() => setActiveTab('stacks')}
      >
        <BookOpen size={18} style={{ flexShrink: 0 }} />
        <span className="sidebar-label">Prompts</span>
      </button>

      <button
        className={`sidebar-item ${activeTab === 'favorites' ? 'active' : ''}`}
        onClick={() => setActiveTab('favorites')}
      >
        <Bookmark size={18} style={{ flexShrink: 0 }} />
        <span className="sidebar-label">
          <span>{isFr ? 'Sauvegardés' : 'Saved'}</span>
          {favorites.length > 0 && <span className="count-pill-num">{favorites.length}</span>}
        </span>
      </button>

      <div className="sidebar-divider" />

      <button className="sidebar-item" onClick={onOpenSubmit}>
        <Plus size={18} style={{ flexShrink: 0 }} />
        <span className="sidebar-label">{isFr ? 'Publier un outil' : 'Launch / Submit'}</span>
      </button>
    </aside>
  );
}
