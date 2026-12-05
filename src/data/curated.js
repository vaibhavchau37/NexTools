export const aiStacks = [
  {
    id: 'solo-founder',
    title: 'Solo SaaS Founder Stack',
    subtitle: 'Ship, market, and automate a product from zero to launch.',
    badge: 'Most Popular',
    toolIds: [27, 31, 2, 10, 35],
    workflow: [
      'Generate UI components in seconds with v0 by Vercel',
      'Build & refactor full-stack code inside Cursor',
      'Write landing page copy & docs using Claude',
      'Design social assets with Canva AI & automate leads via Zapier AI',
    ],
  },
  {
    id: 'video-creator',
    title: 'Faceless Video & Content Studio',
    subtitle: 'Produce scripted, voiced, and edited videos at 10x speed.',
    badge: 'Creator Pick',
    toolIds: [1, 15, 13, 16, 17],
    workflow: [
      'Brainstorm hooks & scripts with ChatGPT',
      'Generate studio-grade voiceovers using ElevenLabs',
      'Create B-roll & visual scenes in Runway ML',
      'Score custom background music with Suno AI & edit in Descript',
    ],
  },
  {
    id: 'research-analyst',
    title: 'Deep Research & Academic Stack',
    subtitle: 'Find peer-reviewed citations, synthesize papers, and verify facts.',
    badge: 'Science & Data',
    toolIds: [4, 39, 40, 38, 25],
    workflow: [
      'Run cited web research with Perplexity AI',
      'Query peer-reviewed scientific consensus via Consensus & Elicit',
      'Verify quantitative math & data models in Wolfram Alpha',
      'Organize and summarize findings inside Notion AI',
    ],
  },
  {
    id: 'growth-seo',
    title: 'SEO & Content Growth Engine',
    subtitle: 'Rank articles, optimize pages, and scale organic traffic.',
    badge: 'Marketing',
    toolIds: [46, 47, 21, 12, 33],
    workflow: [
      'Find low-competition keywords with Semrush AI',
      'Draft & optimize long-form articles in Surfer SEO + Jasper',
      'Generate crisp blog headers with accurate text via Ideogram',
      'Capture & nurture leads in HubSpot AI',
    ],
  },
];

export const promptLibrary = [
  {
    id: 'p1',
    title: 'Senior Architect Code Review',
    tool: 'Claude / ChatGPT',
    category: 'Code & Dev',
    prompt: `Act as a principal software engineer. Review the code below for:
1. Edge cases and silent failure modes
2. Performance bottlenecks (O(n²) loops, unnecessary re-renders, N+1 queries)
3. Security vulnerabilities or missing input validation
Provide a concise prioritized list of fixes with exact code snippets.`,
  },
  {
    id: 'p2',
    title: 'Photorealistic Editorial Portrait',
    tool: 'Midjourney / Flux.1',
    category: 'AI Art & Images',
    prompt: `Editorial magazine portrait of a modern architect in a sunlit concrete studio, shot on Leica M11 50mm f/1.4, natural window light, subtle film grain, warm neutral palette, sharp focus on eyes --ar 4:5 --style raw`,
  },
  {
    id: 'p3',
    title: 'High-Converting Landing Page Hero',
    tool: 'Claude / Jasper',
    category: 'Writing & Content',
    prompt: `Write 5 variations of a SaaS landing page hero section for [PRODUCT] targeting [AUDIENCE].
For each variation include:
- Headline (max 8 words, outcome-driven, no buzzwords)
- Subheadline (1-2 sentences addressing the main pain point)
- Primary CTA button text (action-oriented, 2-4 words)`,
  },
  {
    id: 'p4',
    title: 'Deep Literature Synthesis',
    tool: 'Perplexity / Consensus',
    category: 'Data & Research',
    prompt: `Summarize the current scientific consensus on [TOPIC] based on peer-reviewed studies from the last 5 years. Separate findings into: (a) Strongly supported, (b) Mixed/inconclusive evidence, and (c) Key methodological limitations.`,
  },
];

export const llmRankings = [
  {
    rank: 1,
    model: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    license: 'Proprietary',
    context: '200K',
    codingScore: 96,
    reasoningScore: 94,
    pricePer1M: '$3.00 / $15.00',
    bestFor: 'Software engineering, nuanced writing, agentic workflows',
  },
  {
    rank: 2,
    model: 'GPT-4o',
    provider: 'OpenAI',
    license: 'Proprietary',
    context: '128K',
    codingScore: 93,
    reasoningScore: 93,
    pricePer1M: '$2.50 / $10.00',
    bestFor: 'General multimodal tasks, real-time voice, vision',
  },
  {
    rank: 3,
    model: 'Gemini 1.5 Pro',
    provider: 'Google DeepMind',
    license: 'Proprietary',
    context: '2M',
    codingScore: 90,
    reasoningScore: 91,
    pricePer1M: '$1.25 / $5.00',
    bestFor: 'Massive codebase & video/document analysis (2M context)',
  },
  {
    rank: 4,
    model: 'DeepSeek-V3 / R1',
    provider: 'DeepSeek',
    license: 'Open Weights',
    context: '128K',
    codingScore: 94,
    reasoningScore: 95,
    pricePer1M: '$0.27 / $1.10',
    bestFor: 'Math, deep reasoning, ultra-low-cost API inference',
  },
  {
    rank: 5,
    model: 'Llama 3.1 405B',
    provider: 'Meta',
    license: 'Open Weights',
    context: '128K',
    codingScore: 89,
    reasoningScore: 88,
    pricePer1M: 'Self-hosted / ~$2.00',
    bestFor: 'Enterprise private deployments & fine-tuning',
  },
  {
    rank: 6,
    model: 'Mistral Large 2',
    provider: 'Mistral AI',
    license: 'Open Weights',
    context: '128K',
    codingScore: 88,
    reasoningScore: 87,
    pricePer1M: '$2.00 / $6.00',
    bestFor: 'Multilingual European languages & structured JSON',
  },
];

export const aiNews = [
  {
    id: 'n1',
    date: 'Nov 2026',
    tag: 'Models',
    title: 'Open-weight reasoning models narrow the gap with frontier APIs',
    summary: 'New open-weight models achieve top-tier coding and math benchmarks while cutting inference costs by over 80%.',
  },
  {
    id: 'n2',
    date: 'Nov 2026',
    tag: 'Video AI',
    title: 'Text-to-video tools add native audio sync and physics control',
    summary: 'Leading video generators now output 1080p clips with synchronized sound effects and camera-path keyframes.',
  },
  {
    id: 'n3',
    date: 'Oct 2026',
    tag: 'Dev Tools',
    title: 'AI code editors shift toward multi-file autonomous agents',
    summary: 'IDE assistants can now plan, edit, run tests, and fix regressions across entire repositories.',
  },
  {
    id: 'n4',
    date: 'Oct 2026',
    tag: 'Agents',
    title: 'MCP (Model Context Protocol) becomes standard for tool integrations',
    summary: 'Hundreds of developer and productivity tools now expose native MCP servers for seamless AI agent access.',
  },
];

export const ripTools = [
  { name: 'Google Bard', replacedBy: 'Google Gemini', year: '2024', note: 'Rebranded and upgraded to Gemini.' },
  { name: 'Bing Chat', replacedBy: 'Microsoft Copilot', year: '2023', note: 'Merged into Microsoft Copilot.' },
  { name: 'Lensa Magic Avatars (Peak)', replacedBy: 'Flux.1 / Midjourney', year: '2024', note: 'Superseded by general custom LoRA generators.' },
  { name: 'CodeWhisperer', replacedBy: 'Amazon Q Developer', year: '2024', note: 'Rebranded into Amazon Q Developer.' },
];
