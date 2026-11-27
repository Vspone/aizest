/**
 * 对比页单一数据源。
 *
 * 为什么要有这个文件：对比页链接原先分散在 `components/RelatedContent.astro`
 * 和 `pages/tool/[slug].astro` 两处手写条件分支里，22 个对比页只维护了 17 个 —— 
 * 2026-11-26 内链审计实测 `invideo-vs-capcut`、`perplexity-vs-chatgpt`、
 * `runway-vs-pika`、`grammarly-vs-quillbot-vs-prowritingaid`、`writesonic-vs-jasper`
 * 五个页面只有首页一个入链，属于典型「新页面加了但相关模块忘了登记」。
 *
 * 现在两个组件都从这里过滤：按 category 取「同类对比」，按 tools（工具 slug）
 * 取「与本工具直接相关的对比」。新增对比页时只需在这里加一行。
 *
 * 字段：
 *  - slug       页面 URL（不带前导斜杠）
 *  - label      链接文案（短，别超过 ~40 字符，避免撑破两列布局）
 *  - categories 归属分类：writing / image / video / audio / coding / productivity / design / marketing / data / business
 *  - tools      参与对比的工具 slug（对应 src/content/tools/*.md 的 slug）
 */
export interface ComparisonPage {
  slug: string;
  label: string;
  categories: string[];
  tools: string[];
}

export const COMPARISON_PAGES: ComparisonPage[] = [
  // writing
  { slug: 'chatgpt-vs-claude-vs-gemini', label: 'ChatGPT vs Claude vs Gemini', categories: ['writing', 'productivity'], tools: ['chatgpt', 'claude', 'gemini'] },
  { slug: 'grammarly-vs-quillbot-vs-prowritingaid', label: 'Grammarly vs QuillBot', categories: ['writing'], tools: ['grammarly', 'quillbot'] },
  { slug: 'perplexity-vs-chatgpt', label: 'Perplexity vs ChatGPT', categories: ['writing'], tools: ['perplexity', 'chatgpt'] },
  { slug: 'claude-vs-deepseek', label: 'Claude vs DeepSeek', categories: ['writing', 'coding'], tools: ['claude', 'deepseek'] },
  { slug: 'jasper-vs-writesonic-vs-copyai', label: 'Jasper vs Writesonic vs Copy.ai', categories: ['writing', 'marketing'], tools: ['jasper', 'writesonic', 'copyai'] },
  { slug: 'writesonic-vs-jasper', label: 'Writesonic vs Jasper', categories: ['writing', 'marketing'], tools: ['writesonic', 'jasper'] },

  // image / design
  { slug: 'midjourney-vs-dalle-vs-stable-diffusion', label: 'Midjourney vs DALL-E vs SD', categories: ['image'], tools: ['midjourney', 'dalle', 'stable-diffusion'] },
  { slug: 'midjourney-vs-flux', label: 'Midjourney vs Flux', categories: ['image'], tools: ['midjourney'] },
  { slug: 'canva-vs-firefly-vs-recraft', label: 'Canva AI vs Adobe Firefly vs Recraft', categories: ['image', 'design'], tools: ['canva', 'adobe-firefly', 'recraft'] },
  { slug: 'uizard-vs-canva', label: 'Uizard vs Canva', categories: ['design'], tools: ['uizard', 'canva'] },

  // video / audio
  { slug: 'runway-vs-kling', label: 'Runway vs Kling', categories: ['video'], tools: ['runway', 'kling'] },
  { slug: 'runway-vs-pika', label: 'Runway vs Pika', categories: ['video'], tools: ['runway', 'pika'] },
  { slug: 'invideo-vs-capcut', label: 'InVideo vs CapCut', categories: ['video'], tools: ['invideo', 'capcut'] },
  { slug: 'heygen-vs-synthesia', label: 'HeyGen vs Synthesia', categories: ['video'], tools: ['heygen', 'synthesia'] },
  { slug: 'submagic-vs-opus-clip', label: 'Submagic vs OpusClip', categories: ['video'], tools: ['submagic', 'opus-clip'] },
  { slug: 'elevenlabs-vs-murf-vs-speechify', label: 'ElevenLabs vs Murf vs Speechify', categories: ['audio'], tools: ['elevenlabs', 'murf', 'speechify'] },
  { slug: 'descript-vs-podcastle-vs-veed', label: 'Descript vs Podcastle vs VEED', categories: ['audio', 'video'], tools: ['descript', 'podcastle', 'veed'] },

  // coding
  { slug: 'copilot-vs-cursor', label: 'Copilot vs Cursor', categories: ['coding'], tools: ['copilot', 'cursor'] },
  { slug: 'cursor-vs-windsurf', label: 'Cursor vs Windsurf', categories: ['coding'], tools: ['cursor', 'windsurf'] },
  { slug: 'bolt-vs-lovable', label: 'Bolt vs Lovable', categories: ['coding'], tools: ['bolt', 'lovable'] },

  // productivity / marketing
  { slug: 'notion-vs-clickup-vs-gamma', label: 'Notion AI vs ClickUp vs Gamma', categories: ['productivity'], tools: ['notion-ai', 'clickup', 'gamma'] },
  { slug: 'zapier-vs-make', label: 'Zapier vs Make', categories: ['productivity'], tools: ['zapier', 'make'] },
  { slug: 'semrush-vs-ahrefs', label: 'Semrush vs Ahrefs', categories: ['marketing'], tools: ['semrush', 'ahrefs'] },
];

/** 按分类取对比页（保持数据文件顺序，调用方自行截断）。 */
export function comparisonsByCategory(category: string): ComparisonPage[] {
  return COMPARISON_PAGES.filter((c) => c.categories.includes(category));
}

/** 取与本工具直接相关的对比页。 */
export function comparisonsForTool(slug: string): ComparisonPage[] {
  return COMPARISON_PAGES.filter((c) => c.tools.includes(slug));
}

/**
 * 角色向买手指南（best-ai-tools-for-*）。
 * 这 8 个页面是既有的 SEO 资产，但 2026-11-26 审计显示它们除了首页之外没有任何
 * 正文入链；按分类挂到相关文章底部，让它们重新进入内链网络。
 */
const AUDIENCE_BY_CATEGORY: Record<string, { slug: string; label: string }[]> = {
  writing: [
    { slug: 'best-ai-tools-for-bloggers-2026', label: 'Best AI Tools for Bloggers' },
    { slug: 'best-ai-tools-for-marketers-2026', label: 'Best AI Tools for Marketers' },
    { slug: 'best-ai-tools-for-freelancers-2026', label: 'Best AI Tools for Freelancers' },
    { slug: 'best-ai-tools-for-students-2026', label: 'Best AI Tools for Students' },
  ],
  image: [
    { slug: 'best-ai-tools-for-designers-2026', label: 'Best AI Tools for Designers' },
    { slug: 'best-ai-tools-for-freelancers-2026', label: 'Best AI Tools for Freelancers' },
  ],
  video: [
    { slug: 'best-ai-tools-for-youtube-creators-2026', label: 'Best AI Tools for YouTube Creators' },
    { slug: 'best-ai-tools-for-freelancers-2026', label: 'Best AI Tools for Freelancers' },
  ],
  audio: [
    { slug: 'best-ai-tools-for-youtube-creators-2026', label: 'Best AI Tools for YouTube Creators' },
    { slug: 'best-ai-tools-for-freelancers-2026', label: 'Best AI Tools for Freelancers' },
  ],
  coding: [
    { slug: 'best-ai-tools-for-startups-2026', label: 'Best AI Tools for Startups' },
    { slug: 'best-ai-tools-for-freelancers-2026', label: 'Best AI Tools for Freelancers' },
  ],
  productivity: [
    { slug: 'best-ai-tools-for-startups-2026', label: 'Best AI Tools for Startups' },
    { slug: 'best-ai-tools-for-small-business-2026', label: 'Best AI Tools for Small Business' },
  ],
  data: [
    { slug: 'best-ai-tools-for-startups-2026', label: 'Best AI Tools for Startups' },
    { slug: 'best-ai-tools-for-small-business-2026', label: 'Best AI Tools for Small Business' },
  ],
  design: [
    { slug: 'best-ai-tools-for-designers-2026', label: 'Best AI Tools for Designers' },
    { slug: 'best-ai-tools-for-freelancers-2026', label: 'Best AI Tools for Freelancers' },
  ],
  marketing: [
    { slug: 'best-ai-tools-for-marketers-2026', label: 'Best AI Tools for Marketers' },
    { slug: 'best-ai-tools-for-small-business-2026', label: 'Best AI Tools for Small Business' },
    { slug: 'best-ai-tools-for-bloggers-2026', label: 'Best AI Tools for Bloggers' },
  ],
  business: [
    { slug: 'best-ai-tools-for-small-business-2026', label: 'Best AI Tools for Small Business' },
    { slug: 'best-ai-tools-for-startups-2026', label: 'Best AI Tools for Startups' },
  ],
};

export function audienceGuides(category: string): { slug: string; label: string }[] {
  return AUDIENCE_BY_CATEGORY[category] ?? [];
}
