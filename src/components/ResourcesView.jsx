import React from 'react';
import { Cpu, Newspaper, Skull } from 'lucide-react';
import { llmRankings, aiNews, ripTools } from '../data/curated';

export default function ResourcesView({ lang = 'en', newsItems }) {
  const isFr = lang === 'fr';
  const displayNews = newsItems && newsItems.length > 0 ? newsItems : aiNews;

  return (
    <div style={{ padding: '28px 0' }}>
      {/* LLM Ranking Matrix */}
      <section style={{ marginBottom: '40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <Cpu size={22} color="var(--accent-primary)" />
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
            {isFr ? 'Classement & Comparatif des LLM' : 'Real-Time LLM Ranking Matrix'}
          </h1>
        </div>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '18px', fontSize: '0.94rem' }}>
          {isFr
            ? 'Comparaison des principaux modèles de langage par fenêtre de contexte, code, raisonnement et tarif API.'
            : 'Compare leading Large Language Models by context window, coding, reasoning, license, and API cost (per 1M tokens).'}
        </p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: '12px',
            overflowX: 'auto',
            boxShadow: 'var(--card-shadow)',
          }}
        >
          <table className="compare-table">
            <thead>
              <tr>
                <th style={{ width: 60 }}>Rank</th>
                <th>Model</th>
                <th>Provider</th>
                <th>License</th>
                <th>Context</th>
                <th>Coding</th>
                <th>Reasoning</th>
                <th>API (In / Out 1M)</th>
                <th>Best For</th>
              </tr>
            </thead>
            <tbody>
              {llmRankings.map((m) => (
                <tr key={m.model}>
                  <td className="tabular" style={{ fontWeight: 800 }}>#{m.rank}</td>
                  <td style={{ fontWeight: 700 }}>{m.model}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{m.provider}</td>
                  <td>
                    <span className={`badge ${m.license === 'Open Weights' ? 'badge-free' : 'badge-neutral'}`}>
                      {m.license}
                    </span>
                  </td>
                  <td className="tabular mono" style={{ fontSize: '0.82rem' }}>{m.context}</td>
                  <td className="tabular" style={{ fontWeight: 700, color: 'var(--accent-primary)' }}>{m.codingScore}/100</td>
                  <td className="tabular" style={{ fontWeight: 700, color: 'var(--emerald)' }}>{m.reasoningScore}/100</td>
                  <td className="tabular mono" style={{ fontSize: '0.8rem' }}>{m.pricePer1M}</td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{m.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* AI News */}
      <section style={{ marginBottom: '40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <Newspaper size={22} color="var(--emerald)" />
          <h2 style={{ fontSize: '1.45rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
            {isFr ? 'Actualités IA & Tendances' : 'AI News & Ecosystem Updates'}
          </h2>
        </div>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '18px', fontSize: '0.92rem' }}>
          {isFr ? 'Les dernières évolutions du monde de l’IA.' : 'Key shifts across models, video generation, and AI developer tools.'}
        </p>

        <div className="stacks-grid">
          {displayNews.map((item) => (
            <div key={item.id} className="stack-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span className="badge badge-freemium">{item.tag}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.date}</span>
              </div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '6px' }}>{item.title}</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{item.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* RIP AI Archive */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <Skull size={20} color="var(--text-muted)" />
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
            RIP AI — {isFr ? 'Outils archivés / remplacés' : 'Deprecated & Rebranded Tools Archive'}
          </h2>
        </div>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '0.9rem' }}>
          {isFr
            ? 'Suivi des outils IA qui ont fermé ou fusionné avec de nouvelles plateformes.'
            : 'Tracking retired or rebranded AI tools and what replaced them.'}
        </p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: '12px',
            overflowX: 'auto',
          }}
        >
          <table className="compare-table">
            <thead>
              <tr>
                <th>Tool</th>
                <th>Year</th>
                <th>Replaced / Merged Into</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              {ripTools.map((r) => (
                <tr key={r.name}>
                  <td style={{ fontWeight: 600, textDecoration: 'line-through', color: 'var(--text-muted)' }}>{r.name}</td>
                  <td className="tabular">{r.year}</td>
                  <td style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>{r.replacedBy}</td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
