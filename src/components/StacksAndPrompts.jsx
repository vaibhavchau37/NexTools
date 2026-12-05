import React, { useState } from 'react';
import { Layers, Terminal, Copy, Check, ArrowUpRight } from 'lucide-react';
import { aiStacks, promptLibrary } from '../data/curated';
import ToolLogo from './ToolLogo';

export default function StacksAndPrompts({ allTools, onSelectTool }) {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div style={{ padding: '28px 0' }}>
      {/* AI Stacks Section */}
      <div style={{ marginBottom: '36px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <Layers size={22} color="var(--accent-primary)" />
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
            Curated AI Workflow Stacks
          </h1>
        </div>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '0.95rem' }}>
          Proven combinations of AI tools that work together to complete end-to-end workflows.
        </p>

        <div className="stacks-grid">
          {aiStacks.map((stack) => {
            const stackTools = stack.toolIds
              .map((id) => allTools.find((t) => t.id === id))
              .filter(Boolean);

            return (
              <div key={stack.id} className="stack-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '8px' }}>
                  <h3 style={{ fontSize: '1.08rem', fontWeight: 700 }}>{stack.title}</h3>
                  <span className="badge badge-freemium">{stack.badge}</span>
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
                  {stack.subtitle}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
                  {stackTools.map((tool) => (
                    <button
                      key={tool.id}
                      onClick={() => onSelectTool(tool)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 9px 4px 5px',
                        borderRadius: '8px',
                        border: '1px solid var(--border-color)',
                        background: 'var(--bg-primary)',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                      }}
                    >
                      <ToolLogo tool={tool} size={22} />
                      <span>{tool.name}</span>
                      <ArrowUpRight size={12} color="var(--text-muted)" />
                    </button>
                  ))}
                </div>

                <ol style={{ paddingLeft: '18px', fontSize: '0.83rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {stack.workflow.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>
      </div>

      {/* Prompt Vault Section */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <Terminal size={22} color="var(--emerald)" />
          <h2 style={{ fontSize: '1.45rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
            Prompt Vault
          </h2>
        </div>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '0.95rem' }}>
          Battle-tested prompts ready to copy into ChatGPT, Claude, Midjourney, or Perplexity.
        </p>

        <div className="stacks-grid">
          {promptLibrary.map((item) => {
            const isCopied = copiedId === item.id;
            return (
              <div key={item.id} className="prompt-card">
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '8px' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{item.title}</h3>
                    <span className="badge badge-neutral">{item.tool}</span>
                  </div>
                  <pre className="prompt-code mono">{item.prompt}</pre>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {item.category}
                  </span>
                  <button
                    className="btn-secondary"
                    style={{ height: 30, fontSize: '0.78rem' }}
                    onClick={() => handleCopy(item.id, item.prompt)}
                  >
                    {isCopied ? <Check size={14} color="var(--emerald)" /> : <Copy size={14} />}
                    {isCopied ? 'Copied!' : 'Copy Prompt'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
