/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo, useRef, lazy, Suspense } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight, ArrowLeft, Moon, Sun, FileText, Download, ChevronDown, Check, Send, Youtube,
  Search, FileType, Sparkles, X, Headphones, BookMarked, NotebookPen, ShoppingBag, Mic,
  PenLine, BookOpen, Lightbulb, GraduationCap, Feather, MessageSquareQuote, Brain, Globe2, Activity, Rss, Layers, ArrowRight,
} from 'lucide-react';
import { articles } from './content/articles';
const SpeakingPage = lazy(() => import('./speaking/SpeakingPage'));
import { picks, categoryLabel, PickCategory } from './content/picks';
import { activityData } from './content/activity';
import type { ActivityEntry } from './content/activity';
import sentenceMiningImage from './content/images/sentence-mining.png';
import rtb9Image from './content/images/rtb9-img.png';
import { readingFiles, listeningFiles } from './content/practice';
import { Wordmark, SunIcon, Note, LogoMark, posterSvg, posterHue, coverStyle } from './brand';

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: 'arsenal-of-speaking' | 'personal-essays' | 'arsenal-of-writing';
  filePath: string;
  fileType: 'pdf' | 'docx';
  fileSize: string;
  tag?: string;
  featured?: boolean;
}
export const resources: Resource[] = [
  {
    id: '1',
    title: 'Speak 1.1',
    description: 'Essential speaking materials for IELTS preparation.',
    category: 'arsenal-of-speaking',
    filePath: '/resources/arsenal of speaking/Speak 1.1.pdf',
    fileType: 'pdf',
    fileSize: '2.2 MB',
    tag: 'Speaking',
    featured: true
  },
  {
    id: '2',
    title: 'Task 1 Chunks',
    description: 'Useful phrases and structures for IELTS Writing Task 1.',
    category: 'arsenal-of-writing',
    filePath: '/resources/arsenal of writing/task 1 chunks.docx',
    fileType: 'docx',
    fileSize: '1.9 MB',
    tag: 'Writing',
    featured: true
  },
  {
    id: '3',
    title: 'My Task 2s',
    description: 'Sample Task 2 essays for practice and learning.',
    category: 'personal-essays',
    filePath: '/resources/personal essays/my task 2s.docx',
    fileType: 'docx',
    fileSize: '193 KB',
    tag: 'Essays',
    featured: false
  }
];

/* ---------------------------------------------------------------- helpers */

/** A Twemoji (same set as the home page) that matches each article's topic. */
const ARTICLE_EMOJI: Record<string, string> = {
  'addiction-and-brain': '1f9e0', 'sin-free-life': '1f64f', 'road-to-band-9': '1f3c6',
  'band-9-street': '1f6e3',
  'modern-i-know-everything-generation': '1f92f', 'abiding-by-stereotypes': '1f465', 'ai-and-feedback': '1f3af',
  'annual-review-2026': '1f4c5', 'being-pious': '1f319', 'courses-vs-selfstudy': '2696', 'days-of-japan': '2708',
  'education-pathto-humanity': '1f393', 'how-to-write-an-essay': '270d', 'human-confrontation': '1f4c8',
  'improving-vocabulary': '1f48e', 'journaling-daily': '1f5d2', 'learning-english-neverstops': '1f501',
  'learning-from-internet': '1f4bb', 'founding-javokhirsielts': '1f680', 'profession-as-teacher': '1f3eb',
  'religious-obligations': '1f54a', 'silence-during-progress': '1f92b', 'skills-not-degrees': '1f9f0',
  'the-exodus-of-nation': '1f6ec', 'the-fidelity-trap': '1f494', 'thoughts-on-duolingo': '1f989',
  'university-scam': '1f3db', 'uzbek-culture': '1f3fa', 'wtf-is-ielts': '2753', 'annual-review-2025': '23f3',
};
const EMOJI_FALLBACK = ['1f4dd', '1f4a1', '1f4d6', '1f9e9', '1f331', '1f31f', '2728', '1f3a8', '1f52d', '1f4da', '1f9ed', '1f4ad'];
const emojiFor = (slug: string) => {
  if (ARTICLE_EMOJI[slug]) return ARTICLE_EMOJI[slug];
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return EMOJI_FALLBACK[h % EMOJI_FALLBACK.length];
};

/* Article page helpers: heading ids, the table of contents and reading time */
const slugify = (t: string) => t.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');
const textOf = (n: React.ReactNode): string =>
  typeof n === 'string' || typeof n === 'number' ? String(n)
    : Array.isArray(n) ? n.map(textOf).join('')
    : n && typeof n === 'object' && 'props' in n ? textOf((n as React.ReactElement<{ children?: React.ReactNode }>).props.children) : '';
const headingsOf = (md: string) => {
  const out: { level: number; text: string; id: string }[] = [];
  let fence = false;
  for (const line of md.split('\n')) {
    if (line.trim().startsWith('```')) fence = !fence;
    const m = !fence && line.match(/^(#{2,3})\s+(.+?)\s*#*$/);
    if (m) { const text = m[2].replace(/[*_`]/g, ''); out.push({ level: m[1].length, text, id: slugify(text) }); }
  }
  return out;
};
const readMinutes = (md: string) => Math.max(1, Math.round(md.split(/\s+/).filter(Boolean).length / 220));

function timeAgo(dateStr: string) {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  const days = Math.floor((Date.now() - d.getTime()) / 86_400_000);
  if (days <= 0) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months === 1 ? '' : 's'} ago`;
  const years = Math.floor(days / 365);
  return `${years} year${years === 1 ? '' : 's'} ago`;
}

const ordinal = (n: number) => {
  const s = ['th', 'st', 'nd', 'rd'], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};
function longDate(dateStr: string) {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return `${d.toLocaleDateString('en-US', { month: 'short' })} ${ordinal(d.getDate())} ${d.getFullYear()}`;
}

/** "── LABEL ─────────" divider used for groups in the sidebar */
function Divider({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-ink-400 text-base font-semibold mb-3">
      <span className="whitespace-nowrap">{children}</span>
      <span className="flex-1 h-px bg-body-600 ml-2" />
    </div>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 text-base text-ink-400 hover:text-brand transition-colors mb-10 group cursor-pointer"
    >
      <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
      Back to home
    </button>
  );
}

/* --------------------------------------------------------- activity graph */

const WEEKS = 53;
const CELL = 11;
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAY_LABELS = ['','Mon','','Wed','','Fri',''];

const LEVEL_STYLES = [
  { background: 'var(--body-700)' },
  { background: 'color-mix(in srgb, var(--brand) 25%, var(--body-700))' },
  { background: 'color-mix(in srgb, var(--brand) 50%, var(--body-700))' },
  { background: 'color-mix(in srgb, var(--brand) 75%, var(--body-700))' },
  { background: 'var(--brand)' },
];

function getLevel(count: number) {
  if (count === 0) return 0;
  if (count === 1) return 1;
  if (count === 2) return 2;
  if (count <= 4) return 3;
  return 4;
}

function ContributionGraph({ selectedDate, onDayClick }: { selectedDate?: string; onDayClick?: (date: string) => void }) {
  const [tooltip, setTooltip] = useState<{ date: string; count: number; x: number; y: number } | null>(null);

  const grid = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(today);
    start.setDate(start.getDate() - (WEEKS * 7 - 1));
    start.setDate(start.getDate() - start.getDay());

    const weeks: { date: string; count: number; future: boolean; monthLabel?: string }[][] = [];
    const cur = new Date(start);
    let prevMonth = -1;

    for (let w = 0; w < WEEKS; w++) {
      const week: typeof weeks[0] = [];
      for (let d = 0; d < 7; d++) {
        const dateStr = cur.toISOString().split('T')[0];
        const month = cur.getMonth();
        const entry = activityData[dateStr];
        week.push({
          date: dateStr,
          count: entry ? (entry.count ?? 1) : 0,
          future: cur > today,
          ...(d === 0 && month !== prevMonth ? { monthLabel: MONTHS[month] } : {}),
        });
        if (d === 0 && month !== prevMonth) prevMonth = month;
        cur.setDate(cur.getDate() + 1);
      }
      weeks.push(week);
    }
    return weeks;
  }, []);

  return (
    <div className="relative">
      <div className="flex gap-[2px] overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        <div className="flex flex-col gap-[2px] mr-1.5 shrink-0 pt-[16px]">
          {DAY_LABELS.map((label, i) => (
            <div key={i} className="text-[9px] text-ink-100 text-right pr-0.5" style={{ height: `${CELL}px`, lineHeight: `${CELL}px` }}>
              {label}
            </div>
          ))}
        </div>
        {grid.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[2px] shrink-0">
            <div className="text-[9px] text-ink-100 h-[14px] leading-none whitespace-nowrap">
              {week[0].monthLabel ?? ''}
            </div>
            {week.map((day, di) => (
              <div
                key={di}
                style={{ width: `${CELL}px`, height: `${CELL}px`, ...(day.future ? {} : LEVEL_STYLES[getLevel(day.count)]) }}
                className={`rounded-sm transition-all ${
                  day.future
                    ? 'opacity-0 pointer-events-none'
                    : `${onDayClick && day.count > 0 ? 'cursor-pointer' : 'cursor-default'} ${selectedDate === day.date ? 'ring-2 ring-offset-1 ring-offset-body-900 ring-ink-800' : ''}`
                }`}
                onClick={() => !day.future && day.count > 0 && onDayClick?.(day.date)}
                onMouseEnter={e => {
                  if (day.future) return;
                  const r = (e.target as HTMLElement).getBoundingClientRect();
                  setTooltip({ date: day.date, count: day.count, x: r.left + r.width / 2, y: r.top });
                }}
                onMouseLeave={() => setTooltip(null)}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-1 mt-2 justify-end">
        <span className="text-[9px] text-ink-100">Less</span>
        {LEVEL_STYLES.map((style, i) => (
          <div key={i} className="rounded-sm shrink-0" style={{ width: `${CELL}px`, height: `${CELL}px`, ...style }} />
        ))}
        <span className="text-[9px] text-ink-100">More</span>
      </div>

      {tooltip && (
        <div
          className="fixed z-50 px-2 py-1 text-[10px] bg-ink-900 text-body-900 rounded-md whitespace-nowrap pointer-events-none shadow-md"
          style={{ left: tooltip.x, top: tooltip.y - 32, transform: 'translateX(-50%)' }}
        >
          {tooltip.count > 0 ? `${tooltip.count} ${tooltip.count === 1 ? 'entry' : 'entries'}` : 'No entries'}
          {' · '}
          {new Date(tooltip.date + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------- app */

const pageMotion = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.35 },
};

const PICK_HEADINGS: Record<PickCategory, [string, string]> = {
  music: ["Everyday todo's", '2705'],
  podcast: ['Podcasts I listen to', '1f3a4'],
  movie: ['Recently watched', '1f440'],
  article: ['Worth reading', '1f4da'],
};

/** Twemoji icon, taken from the speaking page. */
const Emoji = ({ code, className = 'emo' }: { code: string; className?: string }) => (
  <img src={`/img/emoji/${code}.svg`} alt="" aria-hidden="true" className={className} />
);

export default function App() {
  const [currentSlug, setCurrentSlug] = useState<string | null>(null);
  const [showResources, setShowResources] = useState<boolean>(false);
  const [showActivities, setShowActivities] = useState<boolean>(false);
  const [showSpeaking, setShowSpeaking] = useState<boolean>(false);
  const [showPractice, setShowPractice] = useState<boolean>(false);
  const [selectedActivityDate, setSelectedActivityDate] = useState<string | undefined>(
    () => Object.keys(activityData).sort().reverse()[0]
  );
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('darkMode');
      if (saved !== null) return JSON.parse(saved);
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // Handle browser back button + initial route
  useEffect(() => {
    const applyPath = () => {
      const path = window.location.pathname.replace('/', '');
      setShowResources(path === 'essential');
      setShowActivities(path === 'activities');
      setShowSpeaking(path === 'speaking');
      setShowPractice(path === 'practice');
      setCurrentSlug(path && articles.find(a => a.slug === path) ? path : null);
    };
    window.addEventListener('popstate', applyPath);
    applyPath();
    return () => window.removeEventListener('popstate', applyPath);
  }, []);

  const go = (path: string) => {
    // The speaking app keeps its own listeners, so leaving it loads the next page afresh
    if (window.location.pathname === '/speaking' && path !== '/speaking') { window.location.assign(path); return; }
    window.history.pushState({}, '', path);
    window.scrollTo(0, 0);
  };
  const navigateToSpeaking = () => {
    setCurrentSlug(null);
    setShowResources(false);
    setShowActivities(false);
    setShowSpeaking(true);
    setShowPractice(false);
    go('/speaking');
  };
  const navigateToPractice = () => {
    setCurrentSlug(null);
    setShowResources(false);
    setShowActivities(false);
    setShowSpeaking(false);
    setShowPractice(true);
    go('/practice');
  };
  const navigate = (slug: string | null) => {
    setShowPractice(false);
    setShowResources(false);
    setShowActivities(false);
    setCurrentSlug(slug);
    go(slug ? `/${slug}` : '/');
  };
  const navigateToResources = () => {
    setCurrentSlug(null);
    setShowActivities(false);
    setShowResources(true);
    go('/essential');
  };
  const navigateToActivities = () => {
    setCurrentSlug(null);
    setShowResources(false);
    setShowActivities(true);
    go('/activities');
  };

  const currentArticle = articles.find(a => a.slug === currentSlug);
  const currentIndex = articles.findIndex(a => a.slug === currentSlug);
  const nextArticle = currentIndex >= 0 && currentIndex < articles.length - 1 ? articles[currentIndex + 1] : null;
  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : null;
  const articleBody = currentArticle?.content || '';
  const articleHeadings = useMemo(() => headingsOf(articleBody), [articleBody]);
  const progressRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLElement>(null);
  const [activeHeading, setActiveHeading] = useState<string | null>(null);

  // Reading progress bar and the "On this page" highlight
  useEffect(() => {
    if (!currentSlug) return;
    setActiveHeading(null);
    const onScroll = () => {
      const el = articleRef.current, bar = progressRef.current;
      if (!el || !bar) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      bar.style.transform = `scaleX(${p})`;
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    let io: IntersectionObserver | undefined;
    const t = setTimeout(() => {
      const hs = articleRef.current?.querySelectorAll('h2[id], h3[id]');
      if (!hs?.length) return;
      io = new IntersectionObserver(es => {
        const vis = es.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActiveHeading(vis[0].target.id);
      }, { rootMargin: '-80px 0px -65% 0px' });
      hs.forEach(h => io!.observe(h));
    }, 400);
    return () => { removeEventListener('scroll', onScroll); clearTimeout(t); io?.disconnect(); };
  }, [currentSlug]);

  const [articleFilter, setArticleFilter] = useState<string>('all');
  const [articleDropdownOpen, setArticleDropdownOpen] = useState(false);
  const articleDropdownRef = useRef<HTMLDivElement>(null);
  const [resourceQuery, setResourceQuery] = useState<string>('');
  const [resourceCategoryFilter, setResourceCategoryFilter] = useState<string>('all');

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (articleDropdownRef.current && !articleDropdownRef.current.contains(e.target as Node)) {
        setArticleDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const getArticleSource = (creator: string) => creator.split(' · ').pop()!;
  const articleSources = ['all', ...Array.from(new Set(
    picks.filter(p => p.category === 'article').map(p => getArticleSource(p.creator))
  ))];

  const groupedPicks = (Object.keys(categoryLabel) as PickCategory[]).map(cat => ({
    category: cat,
    items: picks.filter(p => p.category === cat),
  })).filter(g => g.items.length > 0);

  /** Covers whose image failed to load; they fall back to the gradient cover. */
  const [badCovers, setBadCovers] = useState<Set<string>>(() => new Set());
  const PICK_EMOJI: Record<string, string> = { music: '1f3a7', podcast: '1f3a4', movie: '1f3ac', article: '1f4f0' };

  /* ---------------------------------------------------------- sidebar */
  const Sidebar = () => (
    <aside className="flex flex-col gap-10">
      {groupedPicks.map(({ category, items }) => {
        const filteredItems = category === 'article' && articleFilter !== 'all'
          ? items.filter(p => getArticleSource(p.creator) === articleFilter)
          : items;
        return (
          <div key={category} className="flex flex-col gap-4">
            {(category === 'music' || category === 'article') && (
            <div className="flex justify-between items-center gap-2">
              {category === 'music' && <h2 className="text-base text-ink-400 font-semibold">{PICK_HEADINGS[category][0]} <Emoji code={PICK_HEADINGS[category][1]} /></h2>}
              {category === 'article' && (
                <div
                  className="relative ml-auto"
                  ref={articleDropdownRef}
                  onKeyDown={e => { if (e.key === 'Escape') setArticleDropdownOpen(false); }}
                >
                  <button
                    onClick={() => setArticleDropdownOpen(o => !o)}
                    aria-haspopup="listbox"
                    aria-expanded={articleDropdownOpen}
                    className={`inline-flex items-center gap-1.5 h-8 pl-3 pr-2.5 rounded-full bg-body-800 text-sm text-ink-800 transition-shadow cursor-pointer ${
                      articleDropdownOpen ? 'shadow-[inset_0_0_0_1.5px_var(--brand)]' : 'shadow-[inset_0_0_0_1px_var(--body-600)] hover:shadow-[inset_0_0_0_1px_var(--ink-300)]'
                    }`}
                  >
                    <span className="text-ink-300">Source</span>
                    <span className="font-medium">{articleFilter === 'all' ? 'All' : articleFilter}</span>
                    <ChevronDown className={`w-3.5 h-3.5 text-ink-300 transition-transform duration-200 ${articleDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {articleDropdownOpen && (
                      <motion.div
                        role="listbox"
                        aria-label="Filter articles by source"
                        initial={{ opacity: 0, y: -6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.97 }}
                        transition={{ duration: 0.16, ease: 'easeOut' }}
                        className="absolute right-0 top-full mt-2 z-50 w-60 origin-top-right p-1.5 rounded-xl bg-body-900 shadow-[0_0_0_1px_var(--body-600),0_16px_36px_-10px_rgba(22,24,29,0.22)]"
                      >
                        <p className="kick px-2.5 pt-1.5 pb-2">Filter by source</p>
                        {articleSources.map((source, si) => {
                          const on = articleFilter === source;
                          const count = picks.filter(p => p.category === 'article' && (source === 'all' || getArticleSource(p.creator) === source)).length;
                          const hueS = (200 + si * 137.508) % 360;
                          return (
                            <button
                              key={source}
                              role="option"
                              aria-selected={on}
                              onClick={() => { setArticleFilter(source); setArticleDropdownOpen(false); }}
                              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left text-[14.5px] transition-colors cursor-pointer ${
                                on ? 'bg-body-800 text-ink-800 font-medium' : 'text-ink-400 hover:bg-body-800 hover:text-ink-800'
                              }`}
                            >
                              {source === 'all' ? (
                                <span className="grid place-items-center w-6 h-6 rounded-md bg-body-700 text-ink-400 shrink-0"><Layers className="w-3.5 h-3.5" /></span>
                              ) : (
                                <span
                                  className="grid place-items-center w-6 h-6 rounded-md text-[12px] font-bold shrink-0"
                                  style={{ background: `hsl(${hueS.toFixed(0)} 70% 90%)`, color: `hsl(${hueS.toFixed(0)} 55% 32%)` }}
                                >
                                  {source.replace(/^The /, '')[0]}
                                </span>
                              )}
                              <span className="flex-1 truncate">{source === 'all' ? 'All sources' : source}</span>
                              <span className="text-xs tabular-nums text-ink-300">{count}</span>
                              <Check className={`w-4 h-4 shrink-0 text-brand ${on ? '' : 'invisible'}`} />
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
            )}
            <div>
              <Divider>{categoryLabel[category]}</Divider>
              <div className="flex flex-col gap-5">
                {filteredItems.map((pick, i) => {
                  const content = (
                    <article className="flex gap-3 items-center group">
                      {pick.cover && !badCovers.has(pick.cover) ? (
                        <img
                          src={pick.cover}
                          alt={`Cover for ${pick.title}`}
                          loading="lazy"
                          onError={() => setBadCovers(prev => new Set(prev).add(pick.cover!))}
                          className="rounded-lg shadow-[0_0_0_1px_var(--body-600)] object-cover h-16 w-16 shrink-0"
                        />
                      ) : (
                        <div className="cover h-16 w-16 shrink-0" style={coverStyle(i)} aria-hidden="true"><Emoji code={PICK_EMOJI[category]} /></div>
                      )}
                      <div className="flex flex-col justify-center overflow-hidden">
                        <h3 className="text-ink-800 font-medium leading-snug truncate group-hover:text-brand transition-colors">{pick.title}</h3>
                        <p className="text-ink-300 text-[14.5px] leading-snug truncate">{pick.creator}</p>
                        {(pick.readTime || pick.timeAgo) && (
                          <p className="text-ink-100 text-xs mt-0.5">{pick.readTime || pick.timeAgo}</p>
                        )}
                      </div>
                    </article>
                  );
                  return pick.url ? (
                    <a key={i} href={pick.url} target="_blank" rel="noopener noreferrer" className="block">{content}</a>
                  ) : (
                    <div key={i}>{content}</div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}
    </aside>
  );

  /* ----------------------------------------------------------- render */
  return (
    <div className="relative min-h-screen overflow-x-clip bg-body-900 text-ink-800 transition-colors">
      <div className="grid-overlay" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center w-full">
        {/* Navbar */}
        <header className="w-full flex items-center gap-x-7 gap-y-4 px-4 md:px-6 py-4 min-h-[80px] flex-wrap justify-between md:flex-nowrap">
          <Wordmark onClick={() => navigate(null)} />
          <nav
            aria-label="Main"
            className={`topnav flex gap-1 md:ml-auto order-3 md:order-none w-full md:w-auto justify-between md:justify-end ${
              !showResources && !showActivities && !showSpeaking && !showPractice && !currentSlug ? 'invisible max-md:hidden' : ''
            }`}
          >
            <button onClick={() => navigate(null)} className="brush cursor-pointer" aria-current={currentSlug ? 'page' : undefined}>Articles</button>
            <a href="/speaking" onClick={e => { e.preventDefault(); navigateToSpeaking(); }} className="brush" aria-current={showSpeaking ? 'page' : undefined}>Speaking</a>
            <a href="/practice" onClick={e => { e.preventDefault(); navigateToPractice(); }} className="brush" aria-current={showPractice ? 'page' : undefined}>Reading &amp; Listening</a>
          </nav>
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="mode-btn shrink-0 cursor-pointer text-ink-800"
          >
            <SunIcon className="w-[26px] h-[26px]" />
          </button>
        </header>

        <main className="w-full flex justify-center pt-12 md:pt-16 pb-24">
          <div className="mx-auto max-w-[1280px] w-full px-4 md:px-6">
            <AnimatePresence mode="wait">
              {showSpeaking ? (
                <motion.div key="speaking" {...pageMotion}>
                  <Suspense fallback={<p className="text-ink-300 py-24 text-center">Loading the speaking practice…</p>}>
                    <SpeakingPage />
                  </Suspense>
                </motion.div>
              ) : showPractice ? (
                /* ======================================== READING & LISTENING */
                <motion.div key="practice" {...pageMotion} className="max-w-4xl">
                  <BackButton onClick={() => navigate(null)} />
                  <header className="mb-12">
                    <p className="kick">Practice tests</p>
                    <h1 className="font-head text-[clamp(36px,4.6vw,48px)] font-bold leading-[1.12] tracking-[-0.01em] mb-5 flex items-center gap-4">
                      <Emoji code="1f4da" className="w-[1em] h-[1em]" /> Reading &amp; Listening
                    </h1>
                    <p className="font-head font-semibold text-[clamp(19px,2.2vw,24px)] leading-[1.4] text-ink-300 max-w-[34em]">
                      Full practice tests and audio, ready to open or download.
                    </p>
                  </header>
                  <div className="flex flex-col gap-12">
                    {([
                      { e: '1f4d6', t: 'Reading', files: readingFiles },
                      { e: '1f3a7', t: 'Listening', files: listeningFiles },
                    ]).map(sec => (
                      <section key={sec.t} aria-labelledby={`sec-${sec.t}`}>
                        <h2 id={`sec-${sec.t}`} className="text-ink-400 font-semibold text-base mb-3.5 flex items-center gap-2">
                          {sec.t} <Emoji code={sec.e} />
                          {sec.files.length > 0 && <span className="text-ink-300 font-normal">· {sec.files.length}</span>}
                        </h2>
                        {sec.files.length === 0 ? (
                          <div className="flex items-center gap-[15px] min-h-16 rounded-xl border border-dashed border-body-500 px-4 py-3">
                            <span className="emoji-tile" aria-hidden="true"><Emoji code={sec.e} className="w-[27px] h-[27px]" /></span>
                            <span className="flex flex-col gap-0.5">
                              <span className="text-lg font-medium leading-snug text-ink-800">Coming soon</span>
                              <small className="text-[14.5px] leading-snug text-ink-300">{sec.t} tests will appear here once they’re uploaded.</small>
                            </span>
                          </div>
                        ) : (
                          <ul className="flex flex-col">
                            {sec.files.map(f => {
                              const audio = /\.(mp3|m4a|wav|ogg)$/i.test(f.file);
                              return (
                                <li key={f.file} className="flex flex-col gap-2 py-2">
                                  <a href={f.file} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-[15px] min-h-16">
                                    <span className="emoji-tile" aria-hidden="true"><Emoji code={sec.t === 'Listening' ? '1f4e2' : /\.html?$/i.test(f.file) ? '1f4f0' : '1f4c4'} className="w-[27px] h-[27px]" /></span>
                                    <span className="flex flex-col items-start gap-0.5">
                                      <span className="brush text-lg font-medium leading-snug text-ink-800">{f.title}</span>
                                      {f.note && <small className="text-[14.5px] leading-snug text-ink-300">{f.note}</small>}
                                    </span>
                                    {/\.html?$/i.test(f.file) ? <ArrowUpRight className="w-4 h-4 ml-auto text-ink-300" aria-label="Opens in a new tab" /> : <Download className="w-4 h-4 ml-auto text-ink-300" aria-label="Open or download" />}
                                  </a>
                                  {audio && <audio controls preload="none" src={f.file} className="w-full max-w-md ml-[79px]" />}
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </section>
                    ))}
                  </div>
                </motion.div>
              ) : showResources ? (
                /* ======================================== FILES */
                <motion.div key="resources" {...pageMotion} className="max-w-4xl">
                  <BackButton onClick={() => navigate(null)} />
                  <header className="mb-12">
                    <p className="kick">Free downloads</p>
                    <h1 className="font-head text-[clamp(36px,4.6vw,48px)] font-bold leading-[1.12] tracking-[-0.01em] mb-5">Essential Files</h1>
                    <p className="font-head font-semibold text-[clamp(19px,2.2vw,24px)] leading-[1.4] text-ink-300 max-w-[34em]">
                      The materials I rely on every day — speaking prompts, writing templates, and my own essays.
                      Built over time, refined through use. <span className="text-brand">Yours, free.</span>
                    </p>
                    <div className="mt-6 flex items-center gap-4 text-sm text-ink-300">
                      <span className="flex items-center gap-1.5"><FileText className="w-4 h-4" />{resources.length} files</span>
                      <span>·</span>
                      <span className="flex items-center gap-1.5"><Download className="w-4 h-4" />Free downloads</span>
                    </div>
                  </header>

                  <div className="mb-8 flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-200 pointer-events-none" />
                      <input
                        type="text"
                        placeholder="Search files…"
                        value={resourceQuery}
                        onChange={e => setResourceQuery(e.target.value)}
                        className="w-full min-h-12 pl-10 pr-9 py-2.5 text-base rounded-[10px] border border-body-600 focus:outline-2 focus:outline-brand bg-body-800 text-ink-800 placeholder-ink-300"
                      />
                      {resourceQuery && (
                        <button
                          onClick={() => setResourceQuery('')}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded hover:bg-body-700 transition-colors"
                          aria-label="Clear search"
                        >
                          <X className="w-3.5 h-3.5 text-ink-200" />
                        </button>
                      )}
                    </div>
                    <div className="flex gap-1.5 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
                      {[
                        { id: 'all', label: 'All' },
                        { id: 'arsenal-of-speaking', label: 'Speaking' },
                        { id: 'arsenal-of-writing', label: 'Writing' },
                        { id: 'personal-essays', label: 'Essays' },
                      ].map(cat => (
                        <button
                          key={cat.id}
                          onClick={() => setResourceCategoryFilter(cat.id)}
                          className={`min-h-11 px-[18px] text-[15px] rounded-[10px] whitespace-nowrap transition-shadow cursor-pointer ${
                            resourceCategoryFilter === cat.id
                              ? 'bg-ink-800 text-body-900 font-semibold'
                              : 'bg-body-800 text-ink-800 shadow-[inset_0_0_0_1px_var(--body-600)] hover:shadow-[inset_0_0_0_1px_var(--brand)]'
                          }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {(() => {
                    const q = resourceQuery.trim().toLowerCase();
                    const filtered = resources.filter(r => {
                      const matchesCat = resourceCategoryFilter === 'all' || r.category === resourceCategoryFilter;
                      const matchesQuery = !q || r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q) || (r.tag?.toLowerCase().includes(q) ?? false);
                      return matchesCat && matchesQuery;
                    });
                    if (filtered.length === 0) {
                      return (
                        <div className="text-center py-20 outline-dashed outline-1 outline-body-500 rounded-lg">
                          <Search className="w-8 h-8 text-ink-100 mx-auto mb-3" />
                          <p className="text-ink-300">No files match your search.</p>
                        </div>
                      );
                    }
                    const iconMap = {
                      'arsenal-of-speaking': Headphones,
                      'arsenal-of-writing': NotebookPen,
                      'personal-essays': BookMarked,
                    };
                    return (
                      <div className="grid sm:grid-cols-2 gap-5">
                        {filtered.map(resource => {
                          const Icon = iconMap[resource.category];
                          return (
                            <a
                              key={resource.id}
                              href={resource.filePath}
                              download
                              className="article-entry group relative p-5 rounded-lg bg-body-800 outline outline-1 outline-body-600 hover:outline-body-400"
                            >
                              {resource.featured && (
                                <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-body-700 outline outline-1 outline-body-600 text-xs font-semibold text-brand">
                                  <Sparkles className="w-3 h-3" />
                                  Top pick
                                </span>
                              )}
                              <div className="article-icon w-12 h-12 rounded-xl grid place-items-center mb-4">
                                <Icon className="w-[22px] h-[22px] text-ink-800" strokeWidth={1.75} />
                              </div>
                              <h3 className="text-lg font-medium text-ink-800 mb-1.5">{resource.title}</h3>
                              <p className="text-ink-300 leading-relaxed line-clamp-2 mb-4 min-h-[3rem]">{resource.description}</p>
                              <div className="flex items-center justify-between pt-3 border-t border-body-700">
                                <div className="flex items-center gap-2 text-sm text-ink-200">
                                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded font-mono text-xs uppercase tracking-wide bg-body-700">
                                    <FileType className="w-3 h-3" />
                                    {resource.fileType}
                                  </span>
                                  <span>{resource.fileSize}</span>
                                </div>
                                <span className="inline-flex items-center gap-1 text-sm font-medium text-ink-800 group-hover:text-brand transition-colors">
                                  <Download className="w-4 h-4" />
                                  Download
                                </span>
                              </div>
                            </a>
                          );
                        })}
                      </div>
                    );
                  })()}
                </motion.div>
              ) : showActivities ? (
                /* =================================== ACTIVITIES */
                <motion.div key="activities" {...pageMotion} className="max-w-4xl">
                  <BackButton onClick={() => navigate(null)} />
                  <header className="mb-12">
                    <p className="kick">What I’ve been up to</p>
                    <h1 className="font-head text-[clamp(36px,4.6vw,48px)] font-bold leading-[1.12] tracking-[-0.01em] mb-5">My Activities</h1>
                    <p className="font-head font-semibold text-[clamp(19px,2.2vw,24px)] leading-[1.4] text-ink-300 max-w-[34em]">
                      A log of my daily activity — teaching, writing, working out, and everything in between.
                    </p>
                  </header>

                  <section className="mb-12">
                    <ContributionGraph selectedDate={selectedActivityDate} onDayClick={setSelectedActivityDate} />
                  </section>

                  {selectedActivityDate && activityData[selectedActivityDate] && (
                    <section>
                      <Divider>
                        {new Date(selectedActivityDate + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                      </Divider>
                      <div className="markdown-content mt-6">
                        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
                          {(activityData[selectedActivityDate] as ActivityEntry).content}
                        </ReactMarkdown>
                      </div>
                    </section>
                  )}
                </motion.div>
              ) : !currentSlug ? (
                /* ========================================= HOME */
                <motion.div key="home" {...pageMotion} className="flex flex-col gap-8 md:gap-12 md:pt-20 lg:pt-[calc(10vw-64px)]">
                  {/* Hero */}
                  <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_minmax(260px,34%)] lg:grid-cols-[minmax(0,1fr)_391px] w-full gap-8 max-md:gap-12">
                    <div className="flex flex-col gap-4 max-w-[708px] text-xl leading-8">
                      <h1 className="text-[clamp(38px,11.4vw,50px)] md:text-[72px] font-extrabold tracking-[-0.025em] leading-none mb-3">
                        Hi, I'm Javokhir.
                      </h1>
                      <div className="text-ink-400 flex flex-col gap-4">
                        <p>
                          I'm currently teaching at{' '}
                          <a
                            href="https://cambridgeonline.uz/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hl brush"
                          >
                            cambridgeonline.uz
                          </a>{' '}
                          and running <a href="https://t.me/javokhirsielts" target="_blank" rel="noopener noreferrer" className="hl brush">@javokhirsielts</a>, where I share{' '}
                          <span className="marker">everything I know for free.</span>
                        </p>
                        <p>I'm based in <del className="scratch">Samarkand</del> Samarqand, Uzbekistan.</p>
                      </div>


                    </div>

                    {/* Portrait with the hand-written note */}
                    <div className="portrait relative w-full max-w-[302px] md:max-w-none self-start max-md:mt-24">
                      <Note />
                      <img
                        src="/img/portrait.jpg"
                        width={640}
                        height={640}
                        alt="Portrait of Umerov Javokhir in front of a stormy sky with lightning, with his name in silver letters"
                        className="block w-full h-auto rounded-[7px] shadow-[0_0_0_1px_var(--body-600)]"
                      />
                    </div>
                  </div>

                  {/* Content grid */}
                  <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_391px] md:grid-cols-[minmax(0,1fr)_minmax(260px,34%)] gap-8">
                    <section className="flex flex-col gap-3.5">
                      <div className="flex justify-between items-baseline flex-wrap gap-4 text-base min-h-[26px]">
                        <h2 className="text-ink-400 font-semibold">{articles.length} Articles <Emoji code="1f4dd" /></h2>
                      </div>
                      <nav aria-label="Main sections" className="flex flex-col">
                        {[
                          { e: 'logo', t: 'Speaking Platform', d: '92 topics, a model answer for every question', href: '/speaking', on: navigateToSpeaking },
                          { e: '1f4da', t: 'Reading & Listening', d: 'Practice tests and audio', href: '/practice', on: navigateToPractice },
                          { e: 'telegram', t: 'Telegram', d: 'Daily tips on @javokhirsielts', href: 'https://t.me/javokhirsielts' },
                          { e: 'youtube', t: 'YouTube', d: 'Video lessons and tips', href: 'https://www.youtube.com/@javokhirsielts' },
                          { e: '2615', t: 'Course shop', d: 'My IELTS courses', href: 'https://buymeacoffee.com/umerovjavokhir' },
                        ].map(x => {
                          const inner = (
                            <>
                              <span className="emoji-tile" aria-hidden="true">{x.e === 'logo' ? <LogoMark className="w-[28px] h-[28px] text-ink-800" /> : <Emoji code={x.e} className="w-[27px] h-[27px]" />}</span>
                              <span className="flex flex-col items-start gap-0.5">
                                <span className="brush text-lg font-medium leading-snug text-ink-800">{x.t}</span>
                                <small className="text-[14.5px] leading-snug text-ink-300">{x.d}</small>
                              </span>
                            </>
                          );
                          return 'on' in x && x.on ? (
                            <a key={x.t} href={x.href} onClick={e => { e.preventDefault(); x.on!(); }} className="group flex items-center gap-[15px] min-h-16">{inner}</a>
                          ) : (
                            <a key={x.t} href={x.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-[15px] min-h-16">{inner}</a>
                          );
                        })}
                      </nav>

                      <div className="flex justify-between items-baseline gap-4 mt-6 mb-1">
                        <h2 className="text-base text-ink-400 font-semibold">All articles <Emoji code="1f4da" /></h2>
                      </div>
                      <div className="posters">
                        {articles.map((article, i) => (
                          <button key={article.slug} onClick={() => navigate(article.slug)} className="post cursor-pointer">
                            <span
                              className="pv"
                              dangerouslySetInnerHTML={{ __html: posterSvg(i, article.title, posterHue(i), article.slug) }}
                            />
                            <b>{article.title}{article.isNew && <span className="ml-1.5 px-1.5 py-px rounded bg-highlight text-[11px] font-bold uppercase tracking-wider text-[#16181d] align-[1px]">new</span>}</b>
                            <small>{timeAgo(article.date)}</small>
                          </button>
                        ))}
                      </div>
                    </section>

                    <div className="max-md:mt-7">
                      <Sidebar />
                    </div>
                  </div>
                </motion.div>
              ) : (
                /* ====================================== ARTICLE */
                <motion.div key="article" {...pageMotion}>
                  <div ref={progressRef} className="read-progress" aria-hidden="true" />
                  <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_240px] gap-12 xl:gap-24">
                    <div className="min-w-0 max-w-[720px]">
                      <BackButton onClick={() => navigate(null)} />

                      <article ref={articleRef}>
                        <header className="mb-10">
                          <div className="flex items-center gap-4 mb-7">
                            <span className="emoji-tile emoji-tile-lg" aria-hidden="true">
                              <Emoji code={emojiFor(currentArticle?.slug || '')} className="w-[34px] h-[34px]" />
                            </span>
                            <span className="flex flex-col">
                              <span className="kick !mb-0 !text-[13px]">Article</span>
                              <span className="text-[15px] text-ink-300">{readMinutes(articleBody)} min read</span>
                            </span>
                          </div>
                          <h1 className="font-head text-[clamp(34px,4.6vw,52px)] font-extrabold tracking-[-0.025em] leading-[1.08] mb-5 text-ink-800">
                            {currentArticle?.title}
                          </h1>
                          {currentArticle && (
                            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[15px] text-ink-300">
                              <time>{longDate(currentArticle.date)}</time>
                              <span aria-hidden="true">·</span>
                              <span>{timeAgo(currentArticle.date)}</span>
                              <span aria-hidden="true">·</span>
                              <span>by Umerov Javokhir</span>
                            </p>
                          )}
                        </header>
                        <div className="h-px bg-body-600 mb-10" />

                        <div className="markdown-content">
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            rehypePlugins={[rehypeRaw]}
                            components={{
                              span: ({ node, style, ...props }) => <span style={style} {...props} />,
                              h1: ({ node, children, ...props }) =>
                                textOf(children).trim().toLowerCase() === (currentArticle?.title || '').trim().toLowerCase() ? null : <h2 id={slugify(textOf(children))} {...props}>{children}</h2>,
                              h2: ({ node, children, ...props }) => <h2 id={slugify(textOf(children))} {...props}>{children}</h2>,
                              h3: ({ node, children, ...props }) => <h3 id={slugify(textOf(children))} {...props}>{children}</h3>,
                              img: ({ node, ...props }) => {
                                const src = String(props.src || '');
                                let imageSrc = src;
                                if (src.includes('sentence-mining.png')) imageSrc = sentenceMiningImage;
                                else if (src.includes('rtb9-img.png')) imageSrc = rtb9Image;
                                return <img {...props} src={imageSrc} loading="lazy" />;
                              },
                            }}
                          >
                            {articleBody || 'Content coming soon...'}
                          </ReactMarkdown>
                        </div>
                      </article>

                      {(prevArticle || nextArticle) && (
                        <nav aria-label="More articles" className="mt-16 pt-10 border-t border-body-600 grid sm:grid-cols-2 gap-4">
                          {[{ a: prevArticle, label: 'Previous article', back: true }, { a: nextArticle, label: 'Next article', back: false }].map(({ a, label, back }) => a ? (
                            <button
                              key={label}
                              onClick={() => navigate(a.slug)}
                              className={`group flex items-center gap-4 p-4 rounded-xl text-left outline outline-1 outline-body-600 hover:outline-body-400 hover:bg-body-800 transition-colors cursor-pointer ${back ? '' : 'sm:col-start-2'}`}
                            >
                              <span className="emoji-tile" aria-hidden="true"><Emoji code={emojiFor(a.slug)} className="w-[27px] h-[27px]" /></span>
                              <span className="flex-1 min-w-0">
                                <span className="block text-sm text-ink-300 mb-0.5">{label}</span>
                                <span className="brush text-[17px] font-medium leading-snug text-ink-800">{a.title}</span>
                              </span>
                              {back
                                ? <ArrowLeft className="w-5 h-5 text-ink-300 shrink-0 transition-transform group-hover:-translate-x-1" />
                                : <ArrowRight className="w-5 h-5 text-ink-300 shrink-0 transition-transform group-hover:translate-x-1" />}
                            </button>
                          ) : null)}
                        </nav>
                      )}
                    </div>

                    <aside className="hidden lg:block">
                      <div className="sticky top-8 flex flex-col gap-10 pt-[68px]">
                        {currentArticle && (
                          <div className="post pointer-events-none w-[150px]" aria-hidden="true">
                            <span className="pv" dangerouslySetInnerHTML={{ __html: posterSvg(currentIndex, currentArticle.title, posterHue(currentIndex), currentArticle.slug) }} />
                          </div>
                        )}
                        {articleHeadings.length > 1 && (
                          <nav aria-label="On this page">
                            <p className="kick !text-[13px] !mb-3">On this page</p>
                            <ul className="toc">
                              {articleHeadings.map(h => (
                                <li key={h.id}>
                                  <a
                                    href={`#${h.id}`}
                                    onClick={e => { e.preventDefault(); document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}
                                    className={`${h.level === 3 ? 'pl-6' : 'pl-3.5'} ${activeHeading === h.id ? 'on' : ''}`}
                                  >
                                    {h.text}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </nav>
                        )}
                        <button
                          onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}
                          className="self-start inline-flex items-center gap-2 text-sm text-ink-300 hover:text-ink-800 transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4 rotate-90" /> Back to top
                        </button>
                      </div>
                    </aside>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>

        <footer className="w-full max-w-7xl px-6 md:px-8 pb-12 mt-8">
          <div className="pt-8 border-t border-body-700 flex flex-wrap justify-between gap-4 text-sm text-ink-200">
            <p>© {new Date().getFullYear()} Javokhir</p>
            <p className="font-mono">Samarkand, UZ</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
