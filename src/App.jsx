import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  LayoutGrid,
  Columns3,
  RotateCcw,
  Bookmark,
  Flame,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ThumbsUp,
  GitCompare,
  Check,
  X,
  Clock,
  Image,
  Video,
  Wrench,
  ArrowRight,
  List,
} from 'lucide-react';
import { tools as initialTools, categories as baseCategories, pricingOptions } from './data/tools';
import { supabase, isSupabaseConfigured, mapDbToolToUi } from './lib/supabase';
import { ThemeProvider, FavoritesProvider, useFavorites } from './context/AppContext';
import TopBar from './components/TopBar';
import Sidebar from './components/Sidebar';
import TaaftRow from './components/TaaftRow';
import ToolCard, { getPricingBadgeClass } from './components/ToolCard';
import ToolLogo from './components/ToolLogo';
import ToolDetailPage from './components/ToolDetailPage';
import SubmitToolModal from './components/SubmitToolModal';
import AdminModal from './components/AdminModal';
import TopLeaderboard from './components/TopLeaderboard';
import StacksAndPrompts from './components/StacksAndPrompts';
import ResourcesView from './components/ResourcesView';
import AiMapView from './components/AiMapView';
import CompareModal from './components/CompareModal';
import CommandPalette from './components/CommandPalette';
import Footer from './components/Footer';

const ITEMS_PER_PAGE = 15;

function DirectoryApp() {
  const [activeTab, setActiveTab] = useState('directory'); // 'directory' | 'free' | 'agents' | 'top' | 'resources' | 'stacks' | 'favorites'
  const [freeMode, setFreeMode] = useState(true); // Starts in green Free mode like free.theresanaiforthat.com
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en');
  const [customTools, setCustomTools] = useState(() => {
    const saved = localStorage.getItem('customTools');
    return saved ? JSON.parse(saved) : [];
  });
  const [upvotedIds, setUpvotedIds] = useState(() => {
    const saved = localStorage.getItem('upvotedIds');
    return saved ? JSON.parse(saved) : [];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPricing, setSelectedPricing] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedTag, setSelectedTag] = useState('');
  const [timelineFilter, setTimelineFilter] = useState('all');
  const [sortBy, setSortBy] = useState('votes');
  const [viewMode, setViewMode] = useState('feed'); // 'feed' (TAAFT rows) | 'grid' | 'timeline' | 'ultimate' (Aixploria blocks)
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedTool, setSelectedTool] = useState(null);
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [compareIds, setCompareIds] = useState([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  const [dbTools, setDbTools] = useState(null);
  const [dbNews, setDbNews] = useState([]);

  const { favorites } = useFavorites();
  const isFr = lang === 'fr';

  useEffect(() => { localStorage.setItem('lang', lang); }, [lang]);
  useEffect(() => { localStorage.setItem('customTools', JSON.stringify(customTools)); }, [customTools]);
  useEffect(() => { localStorage.setItem('upvotedIds', JSON.stringify(upvotedIds)); }, [upvotedIds]);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    const fetchInitial = async () => {
      const [{ data: toolsData }, { data: newsData }] = await Promise.all([
        supabase.from('tools').select('*').order('votes', { ascending: false }),
        supabase.from('ai_news').select('*').order('created_at', { ascending: false }).limit(12),
      ]);
      if (toolsData) setDbTools(toolsData.map(mapDbToolToUi));
      if (newsData) setDbNews(newsData);
    };

    fetchInitial();

    const channel = supabase
      .channel('realtime-directory')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'tools' }, (payload) => {
        if (payload.eventType === 'INSERT') {
          const item = mapDbToolToUi(payload.new);
          setDbTools((prev) => (prev ? [item, ...prev.filter((t) => t.id !== item.id)] : [item]));
        } else if (payload.eventType === 'UPDATE') {
          const updated = mapDbToolToUi(payload.new);
          setDbTools((prev) => (prev ? prev.map((t) => (t.id === updated.id ? updated : t)) : prev));
        } else if (payload.eventType === 'DELETE') {
          setDbTools((prev) => (prev ? prev.filter((t) => t.id !== payload.old.id) : prev));
        }
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'ai_news' }, (payload) => {
        if (payload.eventType === 'INSERT') {
          setDbNews((prev) => [payload.new, ...prev]);
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const rawToolsList = useMemo(
    () => (isSupabaseConfigured && dbTools ? dbTools : [...customTools, ...initialTools]),
    [dbTools, customTools]
  );

  const pendingCount = useMemo(
    () => rawToolsList.filter((t) => t.status === 'pending').length,
    [rawToolsList]
  );

  const allTools = useMemo(
    () => rawToolsList.filter((t) => t.status !== 'pending' && t.status !== 'rejected'),
    [rawToolsList]
  );

  const spotlightTool = useMemo(
    () => allTools.find((t) => t.featured) || allTools[0],
    [allTools]
  );

  const counts = useMemo(() => ({
    total: allTools.length,
    newCount: allTools.filter((t) => t.isNew).length,
    freeCount: allTools.filter((t) => t.pricing === 'Free' || t.pricing === 'Open Source' || t.pricing === 'Freemium').length,
    openSource: allTools.filter((t) => t.pricing === 'Open Source').length,
    agents: allTools.filter((t) => t.category === 'ai-agents').length,
    videos: allTools.filter((t) => t.category === 'video-audio').length,
    images: allTools.filter((t) => t.category === 'image-art').length,
    code: allTools.filter((t) => t.category === 'code-dev').length,
  }), [allTools]);

  const getCategoryName = (catId) => {
    const found = baseCategories.find((c) => c.id === catId);
    return found ? `${found.name}` : catId;
  };

  const toggleUpvote = async (toolId) => {
    const alreadyUpvoted = upvotedIds.includes(toolId);
    setUpvotedIds((prev) =>
      alreadyUpvoted ? prev.filter((id) => id !== toolId) : [...prev, toolId]
    );
    if (isSupabaseConfigured && supabase) {
      await supabase.rpc('increment_tool_vote', {
        tool_id: toolId,
        delta: alreadyUpvoted ? -1 : 1,
      });
    }
  };

  const toggleCompare = (tool) => {
    setCompareIds((prev) => {
      if (prev.includes(tool.id)) return prev.filter((id) => id !== tool.id);
      if (prev.length >= 3) return [...prev.slice(1), tool.id];
      return [...prev, tool.id];
    });
  };

  const comparedTools = useMemo(
    () => compareIds.map((id) => allTools.find((t) => t.id === id)).filter(Boolean),
    [compareIds, allTools]
  );

  const handleAddTool = async (newTool) => {
    if (isSupabaseConfigured && supabase) {
      await supabase.from('tools').insert({
        name: newTool.name,
        tagline: newTool.tagline,
        description: newTool.description,
        category: newTool.category,
        tags: newTool.tags,
        pricing: newTool.pricing,
        url: newTool.url,
        logo: newTool.logo || '',
        rating: 4.5,
        votes: 1,
        verified: false,
        featured: false,
        is_new: true,
        is_trending: false,
        date_added: newTool.dateAdded,
        bg_color: newTool.bgColor,
        status: 'pending',
      });
    } else {
      setCustomTools((prev) => [{ ...newTool, status: 'pending' }, ...prev]);
    }
    setActiveTab('directory');
    setSelectedCategory('all');
    setCurrentPage(1);
  };

  const handleApproveTool = async (toolId) => {
    if (isSupabaseConfigured && supabase) {
      await supabase.from('tools').update({ status: 'approved' }).eq('id', toolId);
    } else {
      setCustomTools((prev) => prev.map((t) => (t.id === toolId ? { ...t, status: 'approved' } : t)));
    }
  };

  const handleToggleVerify = async (toolId, verified) => {
    if (isSupabaseConfigured && supabase) {
      await supabase.from('tools').update({ verified }).eq('id', toolId);
    } else {
      setCustomTools((prev) => prev.map((t) => (t.id === toolId ? { ...t, verified } : t)));
    }
  };

  const handleDeleteTool = async (toolId) => {
    if (isSupabaseConfigured && supabase) {
      await supabase.from('tools').delete().eq('id', toolId);
    } else {
      setCustomTools((prev) => prev.filter((t) => t.id !== toolId));
    }
  };

  const handleSelectTag = (tag) => {
    setSelectedTag(tag);
    setActiveTab('directory');
  };

  const filteredTools = useMemo(() => {
    let list = [...allTools];

    if (activeTab === 'favorites') {
      list = list.filter((t) => favorites.includes(t.id));
    } else if (activeTab === 'free') {
      list = list.filter((t) => t.pricing === 'Free' || t.pricing === 'Open Source');
    } else if (activeTab === 'agents') {
      list = list.filter((t) => t.category === 'ai-agents' || t.tags.includes('ai-agent') || t.tags.includes('gpts'));
    } else if (freeMode && activeTab === 'directory') {
      // In Free Mode, prioritize Free, Freemium & Open Source (like free.theresanaiforthat.com)
      list = list.filter((t) => t.pricing !== 'Paid');
    }

    if (selectedCategory !== 'all' && activeTab === 'directory') {
      list = list.filter((t) => t.category === selectedCategory);
    }

    if (selectedPricing !== 'all') {
      list = list.filter((t) => t.pricing === selectedPricing);
    }

    if (statusFilter === 'featured') list = list.filter((t) => t.featured);
    if (statusFilter === 'open-source') list = list.filter((t) => t.pricing === 'Open Source');
    if (statusFilter === 'verified') list = list.filter((t) => t.verified);
    if (statusFilter === 'trending') list = list.filter((t) => t.isTrending);
    if (statusFilter === 'new') list = list.filter((t) => t.isNew);

    if (selectedTag) {
      list = list.filter((t) => t.tags.includes(selectedTag));
    }

    if (timelineFilter !== 'all') {
      list = list.filter((t) => {
        const yr = parseInt((t.dateAdded || '2024').slice(0, 4), 10);
        if (timelineFilter === '2025+') return yr >= 2025;
        if (timelineFilter === '2024') return yr === 2024;
        if (timelineFilter === '2023') return yr === 2023;
        if (timelineFilter === 'older') return yr <= 2022;
        return true;
      });
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.tagline.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q)) ||
          t.pricing.toLowerCase().includes(q)
      );
    }

    list.sort((a, b) => {
      if (sortBy === 'votes') {
        const va = a.votes + (upvotedIds.includes(a.id) ? 1 : 0);
        const vb = b.votes + (upvotedIds.includes(b.id) ? 1 : 0);
        return vb - va;
      }
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return new Date(b.dateAdded) - new Date(a.dateAdded);
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

    return list;
  }, [
    allTools,
    activeTab,
    freeMode,
    favorites,
    selectedCategory,
    selectedPricing,
    statusFilter,
    selectedTag,
    timelineFilter,
    searchQuery,
    sortBy,
    upvotedIds,
  ]);

  const groupedByCategory = useMemo(() => {
    const groups = [];
    baseCategories
      .filter((c) => c.id !== 'all')
      .forEach((cat) => {
        const items = filteredTools.filter((t) => t.category === cat.id);
        if (items.length > 0) groups.push({ category: cat, items });
      });
    return groups;
  }, [filteredTools]);

  const groupedByTimeline = useMemo(() => {
    const map = {};
    filteredTools.forEach((t) => {
      const yr = (t.dateAdded || '2024').slice(0, 4);
      if (!map[yr]) map[yr] = [];
      map[yr].push(t);
    });
    return Object.keys(map)
      .sort((a, b) => Number(b) - Number(a))
      .map((year) => ({ year, items: map[year] }));
  }, [filteredTools]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, selectedPricing, statusFilter, selectedTag, timelineFilter, sortBy, activeTab, viewMode, freeMode]);

  const totalPages = Math.max(1, Math.ceil(filteredTools.length / ITEMS_PER_PAGE));
  const paginatedTools = filteredTools.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedPricing('all');
    setStatusFilter('all');
    setSelectedTag('');
    setTimelineFilter('all');
    setSortBy('votes');
  };

  const similarTools = useMemo(() => {
    if (!selectedTool) return [];
    return allTools
      .filter((t) => t.id !== selectedTool.id && t.category === selectedTool.category)
      .slice(0, 3);
  }, [selectedTool, allTools]);

  const handleSetTab = (tab) => {
    setSelectedTool(null);
    setActiveTab(tab);
  };

  return (
    <div>
      <TopBar
        freeMode={freeMode}
        setFreeMode={setFreeMode}
        activeTab={activeTab}
        setActiveTab={handleSetTab}
        onOpenCommand={() => setIsCommandOpen(true)}
        onOpenSubmit={() => setIsSubmitOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        pendingCount={pendingCount}
        savedCount={favorites.length}
        karma={upvotedIds.length}
        lang={lang}
        setLang={setLang}
      />

      <div className="taaft-layout">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={handleSetTab}
          viewMode={viewMode}
          setViewMode={setViewMode}
          onOpenCommand={() => setIsCommandOpen(true)}
          onOpenSubmit={() => setIsSubmitOpen(true)}
          lang={lang}
        />

        <main className="taaft-main">
          <div className="taaft-container">
            {selectedTool ? (
              <ToolDetailPage
                tool={selectedTool}
                onBack={() => setSelectedTool(null)}
                isUpvoted={upvotedIds.includes(selectedTool.id)}
                onToggleUpvote={toggleUpvote}
                categoryName={getCategoryName(selectedTool.category)}
                onSelectCategory={(cat) => {
                  setSelectedCategory(cat);
                  setActiveTab('directory');
                }}
                onSelectTag={handleSelectTag}
                similarTools={similarTools}
                onSelectTool={setSelectedTool}
                isCompared={compareIds.includes(selectedTool.id)}
                onToggleCompare={toggleCompare}
              />
            ) : activeTab === 'top' ? (
              <TopLeaderboard
                tools={allTools}
                upvotedIds={upvotedIds}
                onToggleUpvote={toggleUpvote}
                onSelectTool={setSelectedTool}
                getCategoryName={getCategoryName}
              />
            ) : activeTab === 'resources' ? (
              <ResourcesView lang={lang} newsItems={dbNews} />
            ) : activeTab === 'map' ? (
              <AiMapView
                allTools={allTools}
                onSelectTool={setSelectedTool}
                onSelectCategory={(cat) => {
                  setSelectedCategory(cat);
                  setActiveTab('directory');
                }}
              />
            ) : activeTab === 'stacks' ? (
              <StacksAndPrompts allTools={allTools} onSelectTool={setSelectedTool} />
            ) : (
              <>
                {/* Exact TAAFT Hero */}
                {activeTab === 'directory' && (
                  <section className="taaft-hero">
                    <div className="taaft-eyebrow">aiexplore.directory / {freeMode ? 'free-mode' : 'all-tools'}</div>
                    <h1 className="taaft-brand-title">
                      {isFr ? 'IL Y A UNE IA POUR ÇA' : "THERE'S AN AI FOR THAT"}
                    </h1>

                    {/* Spotlight Card */}
                    {spotlightTool && (
                      <div className="spotlight-card">
                        <span className="spotlight-pill">Spotlight</span>
                        <ToolLogo tool={spotlightTool} size={46} />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: '2px' }}>
                            {spotlightTool.name}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '8px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {spotlightTool.tagline}
                          </div>
                          <button
                            className="visit-btn"
                            style={{ fontSize: '0.74rem', padding: '4px 10px' }}
                            onClick={() => setSelectedTool(spotlightTool)}
                          >
                            {getCategoryName(spotlightTool.category)} <ArrowRight size={12} />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Search Row */}
                    <div className="taaft-search-row">
                      <div className="taaft-search-wrap">
                        <input
                          type="text"
                          className="taaft-search-input"
                          placeholder={isFr ? 'Rechercher une IA ou une tâche...' : 'Search...'}
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <span className="taaft-kbd-inside mono">⌘ + K</span>
                      </div>
                      <button
                        className="taaft-search-btn"
                        onClick={() => setIsCommandOpen(true)}
                        title="Quick Search"
                      >
                        <Search size={18} />
                      </button>
                    </div>

                    <div className="taaft-sub">
                      {isFr
                        ? `La première page de l'IA. ${allTools.length} outils indexés en temps réel.`
                        : `The front page of AI. ${allTools.length} curated tools updated in real time.`}
                    </div>

                    {/* 3 Quick Action Pills (Exact TAAFT) */}
                    <div className="taaft-quick-actions">
                      <button
                        className={`quick-action-btn ${selectedCategory === 'image-art' ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(selectedCategory === 'image-art' ? 'all' : 'image-art')}
                      >
                        <Image size={15} color="#f87171" />
                        <span>{isFr ? 'Générer des images' : 'Generate images'}</span>
                      </button>

                      <button
                        className={`quick-action-btn ${selectedCategory === 'video-audio' ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(selectedCategory === 'video-audio' ? 'all' : 'video-audio')}
                      >
                        <span className="quick-action-tag new-badge">New</span>
                        <Video size={15} color="#ef4444" />
                        <span>{isFr ? 'Générer des vidéos' : 'Generate videos'}</span>
                      </button>

                      <button
                        className="quick-action-btn"
                        onClick={() => setActiveTab('stacks')}
                      >
                        <span className="quick-action-tag hot-badge">HOT</span>
                        <Wrench size={15} color="#f87171" />
                        <span>{isFr ? 'Mini Outils & Stacks' : 'Mini Tools'}</span>
                      </button>
                    </div>
                  </section>
                )}

                {activeTab === 'free' && (
                  <div style={{ padding: '14px 0 18px' }}>
                    <h1 style={{ fontSize: '1.55rem', fontWeight: 800, marginBottom: '4px' }}>
                      🆓 {isFr ? 'Outils IA 100% Gratuits & Open Source' : '100% Free & Open-Source AI Tools'}
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                      {filteredTools.length} free tools with no subscription required.
                    </p>
                  </div>
                )}

                {activeTab === 'agents' && (
                  <div style={{ padding: '14px 0 18px' }}>
                    <h1 style={{ fontSize: '1.55rem', fontWeight: 800, marginBottom: '4px' }}>
                      🤖 {isFr ? 'Agents IA Autonomes & GPTs' : 'Autonomous AI Agents & Custom GPTs'}
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                      {filteredTools.length} autonomous agents, multi-agent frameworks, and custom GPTs.
                    </p>
                  </div>
                )}

                {activeTab === 'favorites' && (
                  <div style={{ padding: '14px 0 18px' }}>
                    <h1 style={{ fontSize: '1.55rem', fontWeight: 800, marginBottom: '4px' }}>
                      🔖 {isFr ? 'Outils Sauvegardés' : 'Saved AI Tools'}
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                      {favorites.length} bookmarked tools.
                    </p>
                  </div>
                )}

                {/* Horizontal Count Pills Bar (Exact TAAFT) */}
                {activeTab === 'directory' && (
                  <div className="taaft-filter-strip">
                    <button
                      className="today-pill"
                      onClick={() => setStatusFilter(statusFilter === 'new' ? 'all' : 'new')}
                    >
                      <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#34d399' }} />
                      <span>{statusFilter === 'new' ? 'New AI' : 'Today'}</span>
                      <span className="count-pill-num" style={{ background: 'rgba(0,0,0,0.25)', color: '#fff' }}>
                        {counts.newCount}
                      </span>
                    </button>

                    <button
                      className={`count-pill ${selectedCategory === 'all' && statusFilter === 'all' ? 'active' : ''}`}
                      onClick={resetFilters}
                    >
                      <span>Tools</span>
                      <span className="count-pill-num">{counts.total}</span>
                    </button>

                    <button
                      className={`count-pill ${selectedCategory === 'ai-agents' ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(selectedCategory === 'ai-agents' ? 'all' : 'ai-agents')}
                    >
                      <span>Agents</span>
                      <span className="count-pill-num">{counts.agents}</span>
                    </button>

                    <button
                      className={`count-pill ${selectedCategory === 'video-audio' ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(selectedCategory === 'video-audio' ? 'all' : 'video-audio')}
                    >
                      <span>Videos & Audio</span>
                      <span className="count-pill-num">{counts.videos}</span>
                    </button>

                    <button
                      className={`count-pill ${selectedCategory === 'image-art' ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(selectedCategory === 'image-art' ? 'all' : 'image-art')}
                    >
                      <span>Images</span>
                      <span className="count-pill-num">{counts.images}</span>
                    </button>

                    <button
                      className={`count-pill ${selectedCategory === 'code-dev' ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(selectedCategory === 'code-dev' ? 'all' : 'code-dev')}
                    >
                      <span>Code & Dev</span>
                      <span className="count-pill-num">{counts.code}</span>
                    </button>

                    <button
                      className={`count-pill ${statusFilter === 'open-source' ? 'active' : ''}`}
                      onClick={() => setStatusFilter(statusFilter === 'open-source' ? 'all' : 'open-source')}
                    >
                      <span>Open Source</span>
                      <span className="count-pill-num">{counts.openSource}</span>
                    </button>

                    <button className="count-pill" onClick={() => setActiveTab('resources')}>
                      <span>LLM Models</span>
                      <span className="count-pill-num">6</span>
                    </button>
                  </div>
                )}

                {/* Compact Controls Bar */}
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px', padding: '8px 0 12px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                    <select
                      className="btn-secondary"
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                      {baseCategories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.icon} {c.name}
                        </option>
                      ))}
                    </select>

                    <select
                      className="btn-secondary"
                      value={selectedPricing}
                      onChange={(e) => setSelectedPricing(e.target.value)}
                    >
                      <option value="all">Pricing: All</option>
                      {pricingOptions.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>

                    <select
                      className="btn-secondary"
                      value={timelineFilter}
                      onChange={(e) => setTimelineFilter(e.target.value)}
                    >
                      <option value="all">Timeline: All</option>
                      <option value="2025+">2025 – 2026</option>
                      <option value="2024">2024</option>
                      <option value="2023">2023</option>
                      <option value="older">2022 & Earlier</option>
                    </select>

                    <select
                      className="btn-secondary"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                    >
                      <option value="votes">Sort: Most Popular</option>
                      <option value="newest">Sort: Newest</option>
                      <option value="rating">Sort: Highest Rated</option>
                      <option value="name">Sort: Name (A-Z)</option>
                    </select>

                    {selectedTag && (
                      <button className="btn-primary" style={{ height: 32, fontSize: '0.78rem' }} onClick={() => setSelectedTag('')}>
                        #{selectedTag} <X size={12} />
                      </button>
                    )}

                    {(searchQuery || selectedCategory !== 'all' || selectedPricing !== 'all' || statusFilter !== 'all' || selectedTag || timelineFilter !== 'all') && (
                      <button className="btn-secondary" onClick={resetFilters}>
                        <RotateCcw size={12} /> Reset
                      </button>
                    )}
                  </div>

                  {/* View Mode Switcher */}
                  <div style={{ display: 'flex', gap: '4px', background: 'var(--bg-secondary)', padding: '3px', borderRadius: '9px', border: '1px solid var(--border-color)' }}>
                    <button
                      className="btn-secondary"
                      style={{ height: 28, border: 'none', background: viewMode === 'feed' ? 'var(--bg-elevated)' : 'transparent' }}
                      onClick={() => setViewMode('feed')}
                      title="TAAFT Feed View"
                    >
                      <List size={13} /> Feed
                    </button>
                    <button
                      className="btn-secondary"
                      style={{ height: 28, border: 'none', background: viewMode === 'grid' ? 'var(--bg-elevated)' : 'transparent' }}
                      onClick={() => setViewMode('grid')}
                      title="Cards Grid"
                    >
                      <LayoutGrid size={13} /> Cards
                    </button>
                    <button
                      className="btn-secondary"
                      style={{ height: 28, border: 'none', background: viewMode === 'timeline' ? 'var(--bg-elevated)' : 'transparent' }}
                      onClick={() => setViewMode('timeline')}
                      title="Release Timeline"
                    >
                      <Clock size={13} /> Timeline
                    </button>
                    {activeTab === 'directory' && (
                      <button
                        className="btn-secondary"
                        style={{ height: 28, border: 'none', background: viewMode === 'ultimate' ? 'var(--bg-elevated)' : 'transparent' }}
                        onClick={() => setViewMode('ultimate')}
                        title="Aixploria Category Blocks"
                      >
                        <Columns3 size={13} /> Categories
                      </button>
                    )}
                  </div>
                </div>

                {/* Directory Content */}
                {filteredTools.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '56px 20px', background: 'var(--bg-secondary)', borderRadius: '12px', border: '1px solid var(--border-color)', marginTop: '12px' }}>
                    <Flame size={34} color="var(--text-muted)" style={{ margin: '0 auto 10px' }} />
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '6px' }}>
                      {activeTab === 'favorites' ? 'No saved tools yet' : 'No AI tools matched your filters'}
                    </h3>
                    <button className="btn-primary" style={{ marginTop: '10px' }} onClick={resetFilters}>
                      Reset Filters
                    </button>
                  </div>
                ) : viewMode === 'timeline' ? (
                  <div style={{ marginTop: '14px' }}>
                    {groupedByTimeline.map(({ year, items }) => (
                      <div key={year} style={{ marginBottom: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 800, fontSize: '1rem', paddingBottom: '8px', borderBottom: '1px solid var(--border-color)', marginBottom: '8px' }}>
                          <Clock size={16} color="var(--accent-primary)" />
                          <span>{year}</span>
                          <span className="badge badge-neutral tabular">{items.length} AIs</span>
                        </div>
                        <div className="taaft-feed">
                          {items.map((tool) => (
                            <TaaftRow
                              key={tool.id}
                              tool={tool}
                              categoryName={getCategoryName(tool.category)}
                              isUpvoted={upvotedIds.includes(tool.id)}
                              onToggleUpvote={toggleUpvote}
                              onSelectTool={setSelectedTool}
                              onSelectCategory={(cat) => {
                                setSelectedCategory(cat);
                                setActiveTab('directory');
                              }}
                              onSelectTag={handleSelectTag}
                              isCompared={compareIds.includes(tool.id)}
                              onToggleCompare={toggleCompare}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : activeTab === 'directory' && viewMode === 'ultimate' ? (
                  <div className="ultimate-columns">
                    {groupedByCategory.map(({ category, items }) => (
                      <section key={category.id} className="category-block">
                        <div className="category-block-header">
                          <div className="category-block-title">
                            <span>{category.icon}</span>
                            <span>{category.name}</span>
                          </div>
                          <span className="badge badge-neutral tabular">{items.length}</span>
                        </div>
                        <div>
                          {items.map((tool, idx) => {
                            const isUpvoted = upvotedIds.includes(tool.id);
                            const isCompared = compareIds.includes(tool.id);
                            return (
                              <div key={tool.id} className="directory-row">
                                <div className="directory-row-main" onClick={() => setSelectedTool(tool)}>
                                  <span className="tabular" style={{ width: 20, fontSize: '0.74rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                                    {idx + 1}.
                                  </span>
                                  <ToolLogo tool={tool} size={30} />
                                  <div style={{ minWidth: 0, flex: 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                      <span style={{ fontWeight: 600, fontSize: '0.86rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {tool.name}
                                      </span>
                                      {tool.verified && <BadgeCheck size={13} color="#3b82f6" />}
                                      <span className={`badge ${getPricingBadgeClass(tool.pricing)}`}>{tool.pricing}</span>
                                    </div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                      {tool.tagline}
                                    </div>
                                  </div>
                                </div>
                                <div className="directory-row-actions">
                                  <button className={`compare-chip ${isCompared ? 'selected' : ''}`} onClick={() => toggleCompare(tool)}>
                                    {isCompared ? <Check size={11} /> : <GitCompare size={11} />}
                                  </button>
                                  <button className={`upvote-btn ${isUpvoted ? 'upvoted' : ''}`} onClick={() => toggleUpvote(tool.id)}>
                                    <ThumbsUp size={11} />
                                    <span>{(tool.votes + (isUpvoted ? 1 : 0)).toLocaleString()}</span>
                                  </button>
                                  <a href={tool.url} target="_blank" rel="noopener noreferrer" className="icon-btn" style={{ width: 28, height: 28 }}>
                                    <ExternalLink size={12} />
                                  </a>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </section>
                    ))}
                  </div>
                ) : (
                  <>
                    {viewMode === 'grid' ? (
                      <div className="tools-grid">
                        {paginatedTools.map((tool) => (
                          <ToolCard
                            key={tool.id}
                            tool={tool}
                            viewMode="grid"
                            isUpvoted={upvotedIds.includes(tool.id)}
                            onToggleUpvote={toggleUpvote}
                            onSelectTool={setSelectedTool}
                            categoryName={getCategoryName(tool.category)}
                            isCompared={compareIds.includes(tool.id)}
                            onToggleCompare={toggleCompare}
                            onSelectTag={handleSelectTag}
                          />
                        ))}
                      </div>
                    ) : (
                      /* Default Exact TAAFT Feed */
                      <div className="taaft-feed">
                        {paginatedTools.map((tool) => (
                          <TaaftRow
                            key={tool.id}
                            tool={tool}
                            categoryName={getCategoryName(tool.category)}
                            isUpvoted={upvotedIds.includes(tool.id)}
                            onToggleUpvote={toggleUpvote}
                            onSelectTool={setSelectedTool}
                            onSelectCategory={(cat) => {
                              setSelectedCategory(cat);
                              setActiveTab('directory');
                            }}
                            onSelectTag={handleSelectTag}
                            isCompared={compareIds.includes(tool.id)}
                            onToggleCompare={toggleCompare}
                          />
                        ))}
                      </div>
                    )}

                    {totalPages > 1 && (
                      <div className="pagination">
                        <button
                          className="page-btn"
                          disabled={currentPage === 1}
                          onClick={() => {
                            setCurrentPage((p) => p - 1);
                            window.scrollTo({ top: 200, behavior: 'smooth' });
                          }}
                        >
                          <ChevronLeft size={15} />
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                          <button
                            key={page}
                            className={`page-btn ${currentPage === page ? 'active' : ''}`}
                            onClick={() => {
                              setCurrentPage(page);
                              window.scrollTo({ top: 200, behavior: 'smooth' });
                            }}
                          >
                            {page}
                          </button>
                        ))}
                        <button
                          className="page-btn"
                          disabled={currentPage === totalPages}
                          onClick={() => {
                            setCurrentPage((p) => p + 1);
                            window.scrollTo({ top: 200, behavior: 'smooth' });
                          }}
                        >
                          <ChevronRight size={15} />
                        </button>
                      </div>
                    )}
                  </>
                )}
              </>
            )}

            <Footer
              onSelectCategory={setSelectedCategory}
              onOpenSubmit={() => setIsSubmitOpen(true)}
              setActiveTab={setActiveTab}
            />
          </div>
        </main>
      </div>

      {comparedTools.length > 0 && (
        <div className="compare-dock">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>
              Compare ({comparedTools.length}/3):
            </span>
            {comparedTools.map((t) => (
              <span
                key={t.id}
                className="badge badge-neutral"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '4px 8px', fontSize: '0.76rem' }}
              >
                {t.name}
                <button onClick={() => toggleCompare(t)} aria-label={`Remove ${t.name}`}>
                  <X size={11} />
                </button>
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn-secondary" style={{ height: 30, fontSize: '0.78rem' }} onClick={() => setCompareIds([])}>
              Clear
            </button>
            <button
              className="btn-accent"
              style={{ height: 30, fontSize: '0.78rem' }}
              onClick={() => setIsCompareOpen(true)}
            >
              Compare Now
            </button>
          </div>
        </div>
      )}

      <CompareModal
        tools={comparedTools}
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        getCategoryName={getCategoryName}
      />

      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        tools={allTools}
        onSelectTool={setSelectedTool}
      />

      <SubmitToolModal
        isOpen={isSubmitOpen}
        onClose={() => setIsSubmitOpen(false)}
        onAddTool={handleAddTool}
      />

      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        allTools={rawToolsList}
        onApproveTool={handleApproveTool}
        onToggleVerify={handleToggleVerify}
        onDeleteTool={handleDeleteTool}
        isLiveDb={isSupabaseConfigured}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <FavoritesProvider>
        <DirectoryApp />
      </FavoritesProvider>
    </ThemeProvider>
  );
}
