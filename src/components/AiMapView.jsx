import React from 'react';
import { MapPin, ArrowUpRight, BadgeCheck } from 'lucide-react';
import { categories } from '../data/tools';
import ToolLogo from './ToolLogo';

export default function AiMapView({ allTools, onSelectTool, onSelectCategory }) {
  const sectors = categories.filter((c) => c.id !== 'all');

  return (
    <div style={{ padding: '14px 0 36px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
        <MapPin size={22} color="var(--accent-primary)" />
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>AI Ecosystem Map</h1>
      </div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '22px' }}>
        Visual map of all {allTools.length} AI tools grouped across {sectors.length} functional sectors. Click any sector or tool to explore.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '14px',
        }}
      >
        {sectors.map((cat) => {
          const sectorTools = allTools.filter((t) => t.category === cat.id);
          const freeCount = sectorTools.filter(
            (t) => t.pricing === 'Free' || t.pricing === 'Open Source'
          ).length;

          return (
            <div
              key={cat.id}
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: '12px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <button
                    onClick={() => onSelectCategory(cat.id)}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '0.95rem' }}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.name}</span>
                  </button>
                  <span className="badge badge-neutral tabular">{sectorTools.length}</span>
                </div>

                {/* Progress bar showing Free / Open Source share */}
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                    <span>{freeCount} Free / Open Source</span>
                    <span className="tabular">
                      {sectorTools.length > 0 ? Math.round((freeCount / sectorTools.length) * 100) : 0}%
                    </span>
                  </div>
                  <div style={{ height: 5, borderRadius: 999, background: 'var(--bg-primary)', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${sectorTools.length > 0 ? (freeCount / sectorTools.length) * 100 : 0}%`,
                        background: 'var(--emerald)',
                        borderRadius: 999,
                      }}
                    />
                  </div>
                </div>

                {/* Top 4 tools in this sector */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {sectorTools.slice(0, 4).map((t) => (
                    <button
                      key={t.id}
                      onClick={() => onSelectTool(t)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        padding: '4px 8px 4px 4px',
                        borderRadius: '7px',
                        background: 'var(--bg-primary)',
                        border: '1px solid var(--border-color)',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                      }}
                    >
                      <ToolLogo tool={t} size={18} />
                      <span>{t.name}</span>
                      {t.verified && <BadgeCheck size={11} color="#3b82f6" />}
                    </button>
                  ))}
                </div>
              </div>

              <button
                className="visit-btn"
                style={{ justifyContent: 'center', width: '100%' }}
                onClick={() => onSelectCategory(cat.id)}
              >
                Explore {cat.name} <ArrowUpRight size={13} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

