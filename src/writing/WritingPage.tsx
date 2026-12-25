import { Fragment, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { posterSvg } from '../brand';
import { ANGLES, CHANGE, OVERVIEWS, PARAPHRASE, PEEL, PLAN1, PLAN2, SAMPLES, TENSES, THESIS, TRAPS1, TRAPS2, UPGRADE1, UPGRADE2, type Card } from './guides';
import { decode, ROLE_LABEL } from './decode';
import { SKILLS, SKILL_Q, type Skill } from './skills';
import '../speaking/speaking.css';
import './writing.css';
import {
  TASK1, TASK2, MARK1, MARK2, VOCAB, LINKS, GRAMMAR, ERRORS, CHECKLIST,
  type Model, type Criterion, type Task1Lesson, type Task2Lesson, type Step, type Phrase, type Fix,
} from './data';

/**
 * The IELTS Writing Platform: lessons and band 8+ model answers for Task 1 and Task 2,
 * topic collocations, and linking and grammar. It shares the Speaking Platform's look
 * (the .sp styles) and keeps its own views after /writing: #task1/line, #task2/opinion…
 */

/** a Twemoji code, or the name of one of the platform's 3D icons in /img/icons */
const Emo = ({ code, className = 'em' }: { code: string; className?: string }) => (
  <img src={code.startsWith('wr/') ? `/img/icons/${code}.webp?v=1` : code.startsWith('writing-') ? `/img/icons/${code}.webp` : `/img/emoji/${code}.svg`} alt="" aria-hidden="true" className={className} />
);

/** "[[words]]" in a model answer is band 8+ language: shown highlighted */
const Marked = ({ text }: { text: string }) => (
  <>{text.split(/\[\[(.+?)\]\]/).map((s, i) => (i % 2 ? <mark key={i} className="hl">{s}</mark> : <Fragment key={i}>{s}</Fragment>))}</>
);
const words = (m: Model) => m.paras.map(p => p.text.replace(/\[\[|\]\]/g, '')).join(' ').split(/\s+/).filter(Boolean).length;

/** a lesson's cover: the illustration on its deep colour, with the card text top left in the given colour */
function coverSvg(url: string, name: string, task: 1 | 2, colour: string) {
  const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const t = (y: number, size: number, weight: number, text: string, extra = '') =>
    `<text x="12" y="${y}" font-family="Hanken Grotesk, Inter, sans-serif" font-size="${size}" font-weight="${weight}" fill="${colour}" ${extra}>${esc(text)}</text>`;
  return `<svg viewBox="0 0 150 206" aria-hidden="true"><image href="${url}" width="150" height="206" preserveAspectRatio="xMidYMid slice"/>`
    + t(19, 5, 800, "JAVOKHIR'S IELTS", 'letter-spacing=".6" opacity=".8"')
    + t(41, 22, 800, 'IELTS', 'letter-spacing="-.5"')
    + t(53.5, 9, 500, `Writing Task ${task}`, 'opacity=".92"')
    + t(65, 9, 500, name, 'opacity=".92"')
    + `</svg>`;
}

const SECTIONS = [
  { id: 'task1', name: 'Task 1', icon: 'writing-task1' },
  { id: 'task2', name: 'Task 2', icon: 'writing-task2' },
  { id: 'vocab', name: 'Vocabulary', icon: 'writing-vocabulary' },
  { id: 'linking', name: 'Cohesion and grammar', icon: 'writing-cohesion' },
] as const;

const readHash = () => decodeURIComponent(window.location.hash.replace(/^#/, ''));

export default function WritingPage() {
  const [route, setRoute] = useState(readHash);
  useEffect(() => {
    const on = () => setRoute(readHash());
    window.addEventListener('hashchange', on);
    window.addEventListener('popstate', on);
    return () => { window.removeEventListener('hashchange', on); window.removeEventListener('popstate', on); };
  }, []);

  const [view, tab, sub] = route.split('/');
  const known = SECTIONS.some(s => s.id === view);
  const page = known ? view : 'home';

  // a new view opens at the top. Task 1 and Task 2 lessons are pages of their own; in Vocabulary and
  // Cohesion, switching tabs keeps the place
  const screen = page === 'task1' || page === 'task2' ? `${page}/${tab ?? ''}/${sub ?? ''}` : page;
  useEffect(() => { window.scrollTo(0, 0); }, [screen]);

  // Escape goes back to the platform's home, as on the Speaking Platform
  useEffect(() => {
    if (page === 'home') return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      const t = e.target as HTMLElement;
      if (t instanceof HTMLInputElement && t.value) return;
      goHome();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [page]);

  const goHome = () => { history.pushState(null, '', location.pathname + location.search); setRoute(''); };

  return (
    <div className="sp wr">
      {page !== 'home' && (
        <div className="wrap wr-back">
          <button type="button" onClick={goHome} className="back-btn group" aria-label="Back to Writing" aria-keyshortcuts="Escape">
            <span className="back-btn-ic" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
            </span>
            <span className="bk-t"><small>Back to</small><span className="brush">Writing</span></span>
            <kbd className="back-btn-key" aria-hidden="true">esc</kbd>
          </button>
        </div>
      )}
      {page === 'home' && <Home />}
      {page === 'task1' && <Task1 tab={tab} sub={sub} />}
      {page === 'task2' && <Task2 tab={tab} sub={sub} />}
      {page === 'vocab' && <Vocab tab={tab} />}
      {page === 'linking' && <Linking tab={tab} />}
    </div>
  );
}

/* ------------------------------------------------------------------ home */

type Post = { href: string; name: string; sub: string; svg: string };
const task1Posts = (): Post[] => TASK1.map((l, i) => ({ href: `#task1/${l.id}`, name: l.name, sub: `Task 1 · ${l.sub}`, svg: l.cover ? coverSvg(l.cover[0], l.name, 1, l.cover[1]) : posterSvg(i, l.name, l.hue) }));
const task2Posts = (): Post[] => TASK2.map((l, i) => ({ href: `#task2/${l.id}`, name: l.name, sub: `Task 2 · ${l.sub}`, svg: l.cover ? coverSvg(l.cover[0], l.name, 2, l.cover[1]) : posterSvg(i + 6, l.name, l.hue) }));

/** Lesson posters; each opens its lesson as a page of its own. */
const Posts = ({ list }: { list: Post[] }) => (
  <div className="posts">
    {list.map(p => (
      <a key={p.href} className="post" href={p.href}>
        <span className="pv" dangerouslySetInnerHTML={{ __html: p.svg }} />
        <b>{p.name}</b>
      </a>
    ))}
  </div>
);

function Home() {
  const road = useMemo(() => [...task1Posts(), ...task2Posts()], []);
  return (
    <section className="wrap">
      <div className="cols">
        <div>
          <nav aria-label="Writing sections">
            {SECTIONS.map(s => (
              <a key={s.id} className="tc" href={`#${s.id}`}>
                <span className="ti ti-lg" aria-hidden="true"><Emo code={s.icon} /></span>
                <span className="tn"><span>{s.name}</span></span>
              </a>
            ))}
          </nav>
          <section className="road">
            <div className="sh"><span className="cnt">{road.length} Lessons</span></div>
            <Posts list={road} />
          </section>
        </div>
        <aside>
          <div className="sh"><h2>Examiner's checklist</h2></div>
          <ul className="wr-check">
            {CHECKLIST.map(c => (
              <li key={c.t}>
                <span className="ti" aria-hidden="true"><Emo code={c.e} className={c.e.startsWith('wr/') ? 'em em3d' : 'em'} /></span>
                <span><b>{c.t}</b><small>{c.d}</small></span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ shared pieces */

function Head({ kick, icon, title, lead, children }: { kick: string; icon: string; title: string; lead: string; children?: React.ReactNode }) {
  return (
    <div className="chd">
      <div>
        <p className="kick">{kick}</p>
        <h1><Emo code={icon} /> {title}</h1>
        <p className="lead">{lead}</p>
      </div>
      {children}
    </div>
  );
}

function Tabs({ base, items, current, label }: { base: string; items: { id: string; name: string }[]; current: string; label: string }) {
  return (
    <nav className="wr-tabs" aria-label={label}>
      {items.map(t => (
        <a key={t.id} href={`#${base}/${t.id}`} aria-current={t.id === current ? 'page' : undefined}>{t.name}</a>
      ))}
    </nav>
  );
}

const MarkingLink = ({ href, title }: { href: string; title: string }) => (
  <nav className="wr-mark" aria-label="Marking">
    <a className="tc" href={href}>
      <span className="ti" aria-hidden="true"><Emo code="wr/scales" className="em em3d" /></span>
      <span className="tn"><span>{title}<small>The four criteria, band 7 vs band 9</small></span></span>
    </a>
  </nav>
);

/** Previous and next lesson, in the same cards as the articles on the home page */
function LessonNav({ base, icon, items, current }: { base: string; icon: string; items: { id: string; name: string }[]; current: string }) {
  const i = items.findIndex(x => x.id === current);
  const prev = items[i - 1], next = items[i + 1];
  if (!prev && !next) return null;
  return (
    <nav aria-label="More lessons" className="mt-16 grid sm:grid-cols-2 gap-4">
      {[{ a: prev, label: 'Previous lesson', back: true }, { a: next, label: 'Next lesson', back: false }].map(({ a, label, back }) => a ? (
        <a
          key={label}
          href={`#${base}/${a.id}`}
          className={`group flex items-center gap-4 p-4 rounded-xl text-left outline outline-1 outline-body-600 hover:outline-body-400 hover:bg-body-800 transition-colors no-underline ${back ? '' : 'sm:col-start-2'}`}
        >
          <span className="emoji-tile" aria-hidden="true"><Emo code={a.id === 'marking' ? 'wr/scales' : icon} className="w-[27px] h-[27px]" /></span>
          <span className="flex-1 min-w-0">
            <span className="block text-sm text-ink-300 mb-0.5">{label}</span>
            <span className="brush text-[17px] font-medium leading-snug text-ink-800">{a.name}</span>
          </span>
          {back
            ? <ArrowLeft className="w-5 h-5 text-ink-300 shrink-0 transition-transform group-hover:-translate-x-1" />
            : <ArrowRight className="w-5 h-5 text-ink-300 shrink-0 transition-transform group-hover:translate-x-1" />}
        </a>
      ) : null)}
    </nav>
  );
}

const Structure = ({ steps }: { steps: Step[] }) => (
  <ol className="wr-steps">
    {steps.map(s => <li key={s.t}><b>{s.t}</b><span>{s.d}</span></li>)}
  </ol>
);

function ModelAnswer({ m, task }: { m: Model; task: 1 | 2 }) {
  return (
    <section className="wr-block">
      <h3 className="wr-h">Model answer <span className="wr-band">Band 8+</span></h3>
      <div className="wr-q">
        <p className="wr-q-k">The question</p>
        <p>{m.q}</p>
        {m.data && (
          <div className="wr-table">
            <table>
              <thead><tr>{m.data.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
              <tbody>{m.data.rows.map(r => <tr key={String(r[0])}>{r.map((c, i) => i ? <td key={i}>{c}</td> : <th key={i} scope="row">{c}</th>)}</tr>)}</tbody>
            </table>
            {m.data.note && <p className="wr-note">{m.data.note}</p>}
          </div>
        )}
        {m.picture && (
          <div className="wr-pic">
            {m.picture.map(g => (
              <div key={g.label}><p className="wr-q-k">{g.label}</p><ul>{g.items.map(x => <li key={x}>{x}</li>)}</ul></div>
            ))}
          </div>
        )}
      </div>
      <article className="wr-essay">
        {m.paras.map(p => (
          <div key={p.role} className="wr-para">
            <p className="wr-role">{p.role}</p>
            <p><Marked text={p.text} /></p>
          </div>
        ))}
        <p className="wr-foot"><span>{words(m)} words</span><span>{task === 1 ? 'At least 150 needed' : 'At least 250 needed'}</span><span><mark className="hl">Highlighted</mark> band 8+ language</span></p>
      </article>
    </section>
  );
}

/* ------------------------------------------------------------------ the Task 1 and Task 2 method pages */

const Cards = ({ list }: { list: Card[] }) => (
  <div className="wr-cards">
    {list.map(g => (
      <section key={g.name}>
        <h3>{g.name}</h3>
        <p className="wr-ws">{g.words}</p>
        <p className="wr-ex">{g.ex}</p>
        {g.note && <p className="wr-n">{g.note}</p>}
      </section>
    ))}
  </div>
);
const Lang = ({ list }: { list: Phrase[] }) => <ul className="wr-lang">{list.map(x => <li key={x.p}><b>{x.p}</b><span>{x.ex}</span></li>)}</ul>;
const Upgrades = ({ list }: { list: Fix[] }) => (
  <ol className="wr-fix">
    {list.map(f => (
      <li key={f.wrong}>
        <p className="wr-wrong"><span aria-label="Band 6">✗</span>{f.wrong}</p>
        <p className="wr-right"><span aria-label="Band 9">✓</span>{f.right}</p>
        <p className="wr-n">{f.why}</p>
      </li>
    ))}
  </ol>
);
const Block = ({ title, lead, children }: { title: string; lead?: string; children: React.ReactNode }) => (
  <section className="wr-block"><h3 className="wr-h">{title}</h3>{lead && <p className="wr-p">{lead}</p>}{children}</section>
);

/* numbers into band 9 words: a share ("just over a quarter") or a change ("almost doubled") */
const SHARES: [number, string][] = [[10, 'one in ten'], [20, 'a fifth'], [25, 'a quarter'], [100 / 3, 'a third'], [40, 'two-fifths'], [50, 'half'], [60, 'three-fifths'], [200 / 3, 'two-thirds'], [75, 'three-quarters'], [80, 'four-fifths'], [90, 'nine in ten']];
function shareWords(n: number): string[] {
  if (n <= 0) return ['none', 'not a single one'];
  if (n >= 100) return ['all', 'every single one'];
  const [a, w] = SHARES.reduce((b, x) => (Math.abs(x[0] - n) < Math.abs(b[0] - n) ? x : b));
  const d = n - a, out: string[] = [];
  if (Math.abs(d) < 0.5) out.push(`exactly ${w}`, w);
  else if (d > 0 && d <= 3) out.push(`just over ${w}`, `slightly more than ${w}`);
  else if (d < 0 && d >= -3) out.push(`just under ${w}`, `almost ${w}`, `nearly ${w}`);
  else out.push(`roughly ${w}`, `approximately ${w}`);
  if (n > 50) out.push(n >= 70 ? 'a large majority' : 'the majority');
  else if (n < 50) out.push(n <= 10 ? 'a tiny minority' : n <= 25 ? 'a small minority' : 'a minority');
  return out;
}
function changeWords(a: number, b: number): { verb: string; line: string }[] {
  if (a <= 0 || b < 0) return [];
  const r = b / a, pct = Math.round(Math.abs(r - 1) * 100), up = b > a;
  if (pct === 0) return [{ verb: 'remained stable', line: `remained stable at ${b}` }, { verb: 'stayed unchanged', line: `stayed unchanged at ${b}` }];
  const how = pct >= 50 ? 'dramatically' : pct >= 20 ? 'sharply' : pct >= 5 ? 'steadily' : 'slightly';
  const out = [{ verb: `${up ? 'rose' : 'fell'} ${how}`, line: `${up ? 'rose' : 'fell'} ${how} from ${a} to ${b}, ${up ? 'an increase' : 'a decrease'} of ${pct}%` }];
  const times: [number, string][] = [[2, 'doubled'], [3, 'tripled'], [4, 'quadrupled'], [0.5, 'halved']];
  for (const [k, w] of times) {
    const off = r / k;
    if (Math.abs(off - 1) < 0.02) out.push({ verb: w, line: `${w}, from ${a} to ${b}` });
    else if (off < 1 && off > 0.9) out.push({ verb: `almost ${w}`, line: `almost ${w}, from ${a} to ${b}` });
    else if (off > 1 && off < 1.1) out.push({ verb: `more than ${w}`, line: `more than ${w}, from ${a} to ${b}` });
  }
  if (!up && b === 0) out.push({ verb: 'fell to zero', line: `fell to zero, from ${a}` });
  const adj = { dramatically: 'dramatic', sharply: 'sharp', steadily: 'steady', slightly: 'slight' }[how];
  out.push({ verb: `saw a ${adj} ${up ? 'rise' : 'fall'}`, line: `there was a ${adj} ${up ? 'rise' : 'fall'} in the figure, from ${a} to ${b}` });
  return out;
}

function NumberTool() {
  const [mode, setMode] = useState<'share' | 'change'>('share');
  const [share, setShare] = useState('27');
  const [from, setFrom] = useState('40');
  const [to, setTo] = useState('78');
  const n = parseFloat(share), a = parseFloat(from), b = parseFloat(to);
  const words = mode === 'share' ? (Number.isFinite(n) ? shareWords(n) : []) : (Number.isFinite(a) && Number.isFinite(b) ? changeWords(a, b).map(x => x.line) : []);
  return (
    <div className="wr-tool">
      <div className="wr-seg" role="tablist" aria-label="Kind of number">
        <button type="button" role="tab" aria-selected={mode === 'share'} onClick={() => setMode('share')}>A share (%)</button>
        <button type="button" role="tab" aria-selected={mode === 'change'} onClick={() => setMode('change')}>A change (from → to)</button>
      </div>
      <div className="wr-tool-in">
        {mode === 'share' ? (
          <label>Percentage<input className="fld" inputMode="decimal" value={share} onChange={e => setShare(e.target.value)} /></label>
        ) : (<>
          <label>From<input className="fld" inputMode="decimal" value={from} onChange={e => setFrom(e.target.value)} /></label>
          <label>To<input className="fld" inputMode="decimal" value={to} onChange={e => setTo(e.target.value)} /></label>
        </>)}
      </div>
      <div className="wr-tool-out" aria-live="polite">
        <p className="wr-q-k">{mode === 'share' ? 'Write it as' : 'The figure…'}</p>
        {words.length ? <ul>{words.map(w => <li key={w}>{w}</li>)}</ul> : <p className="wr-n">Type a number to see the band 9 version.</p>}
      </div>
    </div>
  );
}

function Guide1() {
  return (
    <div className="wr-lesson">
      <p className="wr-intro">Every Task 1 is the same task in a different costume. Whatever the visual, the examiner wants an accurate summary, a clear overview and well-chosen comparisons. Master the method here, then practise it on the six lessons.</p>
      <Block title="The 20-minute plan"><Structure steps={PLAN1} /></Block>
      <Block title="Numbers into words" lead="Band 9 writers rarely copy numbers. They turn them into fractions, proportions and multiples. Try it with any figure from a chart."><NumberTool /></Block>
      <Block title="Paraphrase the question" lead="Your introduction is the question in your own words. Learn these swaps once, use them in every test."><Lang list={PARAPHRASE} /></Block>
      <Block title="Overview formulas" lead="Two sentences, no numbers, straight after the introduction. Choose the frame that fits the visual."><Lang list={OVERVIEWS} /></Block>
      <Block title="The language of change"><Cards list={CHANGE} /></Block>
      <Block title="The right tense" lead="The dates on the chart decide the tense. Check them before you write a word."><Lang list={TENSES} /></Block>
      <Block title="Band 6 → band 9"><Upgrades list={UPGRADE1} /></Block>
      <Block title="What keeps students at band 6"><ul className="wr-traps">{TRAPS1.map(t => <li key={t}>{t}</li>)}</ul></Block>
    </div>
  );
}

/* the question decoder: reads only the instruction, names each thing it asks, and gives the plan (logic in decode.ts) */
function Decoder() {
  const [q, setQ] = useState('');
  const text = q.trim();
  const d = useMemo(() => (text.length > 25 ? decode(text) : undefined), [text]);
  const l = d?.kind && TASK2.find(x => x.id === d.kind);
  return (
    <div className="wr-tool">
      <label className="wr-q-k" htmlFor="wr-dec">Paste or type a Task 2 question</label>
      <textarea id="wr-dec" className="fld wr-ta" rows={3} value={q} onChange={e => setQ(e.target.value)} placeholder="e.g. Some people believe that… To what extent do you agree or disagree?" />
      <div className="wr-samples">
        <span>Or try one:</span>
        {SAMPLES.map((s, i) => <button key={s} type="button" onClick={() => setQ(s)}>Question {i + 1}</button>)}
      </div>
      {d && (
        <div className="wr-tool-out" aria-live="polite">
          <p className="wr-dec-q">{d.statement}{d.statement && d.instruction ? ' ' : ''}{d.instruction && <mark className="hl">{d.instruction}</mark>}</p>
          {l ? (<>
            <p className="wr-q-k">What the examiner asks</p>
            <ol className="wr-dec-parts">{d.parts.map((p, i) => <li key={i}><b>{ROLE_LABEL[p.role]}</b> <span>{p.text}</span></li>)}</ol>
            <p className="wr-q-k">Essay type</p>
            <p className="wr-dec-t">{l.name} <small>{l.sub}</small></p>
            {d.note && <p className="wr-dec-note">{d.note}</p>}
            <p className="wr-q-k">Your position</p>
            <p className="wr-p">{l.position}</p>
            <p className="wr-q-k">Your plan</p>
            <ol className="wr-dec-plan">{l.steps.map(s => <li key={s.t}><b>{s.t}</b> {s.d}</li>)}</ol>
            <a className="wr-dec-go" href={`#task2/${l.id}`}>Open the {l.name} lesson and its model answer →</a>
          </>) : <p className="wr-n">I can't find the instruction yet. Add the question or command at the end, for example "To what extent do you agree or disagree?" or "Discuss both views and give your own opinion."</p>}
        </div>
      )}
    </div>
  );
}

function Guide2() {
  return (
    <div className="wr-lesson">
      <p className="wr-intro">Task 2 is worth twice as much as Task 1, and most marks are lost before the first sentence: a misread question, an unclear position, ideas that never develop. This page fixes all three.</p>
      <Block title="Question decoder" lead="The first five minutes decide your band. Paste a question and see what the examiner is really asking."><Decoder /></Block>
      <Block title="The 40-minute plan"><Structure steps={PLAN2} /></Block>
      <Block title="Thesis formulas" lead="One sentence at the end of your introduction that states your answer. The examiner should know your position before the first body paragraph."><Lang list={THESIS} /></Block>
      <Block title="Anatomy of a body paragraph" lead="One idea, fully developed. Point, explain, give an example, link back to the question.">
        <div className="wr-essay">
          {PEEL.map(p => <div className="wr-para" key={p.role}><p className="wr-role">{p.role}</p><p><Marked text={p.text} /></p></div>)}
        </div>
      </Block>
      <Block title="Never run out of ideas" lead="Stuck? Run the question through these eight angles. Two or three will always give you a strong paragraph."><Cards list={ANGLES} /></Block>
      <Block title="Band 6 → band 9"><Upgrades list={UPGRADE2} /></Block>
      <Block title="What keeps students at band 6"><ul className="wr-traps">{TRAPS2.map(t => <li key={t}>{t}</li>)}</ul></Block>
    </div>
  );
}

function Marking({ list }: { list: Criterion[] }) {
  return (
    <div className="wr-lesson">
      <p className="wr-intro">Your writing is marked on four criteria, each worth a quarter of the score. The band you get is their average, so a weak criterion pulls everything down.</p>
      <div className="wr-crit">
        {list.map(c => (
          <section key={c.code}>
            <p className="wr-code">{c.code}</p>
            <h3>{c.name}</h3>
            <p className="wr-what">{c.what}</p>
            <dl><dt>Band 7</dt><dd>{c.b7}</dd><dt>Band 9</dt><dd>{c.b9}</dd></dl>
          </section>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Task 1 */

function Task1({ tab, sub }: { tab?: string; sub?: string }) {
  if (tab === 'models') return <Models task={1} n={sub} />;
  const l = TASK1.find(x => x.id === tab);
  const chain1 = [...TASK1, { id: 'marking', name: 'How Task 1 is marked' }];
  if (l) return (
    <section className="wrap pg">
      <Head kick="Academic Task 1 · 20 minutes" icon="writing-task1" title={l.name} lead={l.sub} />
      <Lesson1 l={l} />
      <LessonNav base="task1" icon="writing-task1" items={chain1} current={l.id} />
    </section>
  );
  if (tab === 'marking') return (
    <section className="wrap pg">
      <Head kick="Academic Task 1" icon="writing-task1" title="How Task 1 is marked" lead="The four criteria, and what separates band 7 from band 9." />
      <Marking list={MARK1} />
      <LessonNav base="task1" icon="writing-task1" items={chain1} current="marking" />
    </section>
  );
  return (
    <section className="wrap pg">
      <Head kick="Academic Task 1 · 20 minutes" icon="writing-task1" title="Task 1" lead="Six kinds of visual, one clear method: introduce, give an overview, then report the key features." />
      <div className="wr-links">
        <MarkingLink href="#task1/marking" title="How Task 1 is marked" />
        <ModelsLink task={1} />
      </div>
      <Guide1 />
    </section>
  );
}

function Lesson1({ l }: { l: Task1Lesson }) {
  return (
    <div className="wr-lesson" key={l.id}>
      <p className="wr-intro">{l.intro}</p>
      <section className="wr-block"><h3 className="wr-h">The structure</h3><Structure steps={l.steps} /></section>
      <section className="wr-block">
        <h3 className="wr-h">Key language</h3>
        <ul className="wr-lang">{l.language.map(x => <li key={x.p}><b>{x.p}</b><span>{x.ex}</span></li>)}</ul>
      </section>
      <section className="wr-block">
        <h3 className="wr-h">Watch out</h3>
        <ul className="wr-traps">{l.traps.map(t => <li key={t}>{t}</li>)}</ul>
      </section>
      <ModelAnswer m={l.model} task={1} />
    </div>
  );
}

/* ------------------------------------------------------------------ model answers */

type ModelEssay = { id: string; n: number; type: string; q: string; wc: number; keys: string[]; full: boolean; paras: string[] };
type Task = 1 | 2;
const MODEL_COUNT: Record<Task, number> = { 1: 11, 2: 119 };
const MODEL_TYPES: Record<Task, [string, string][]> = {
  1: [['table', 'Table'], ['bar', 'Bar chart'], ['map', 'Map or plan'], ['process', 'Process'], ['mixed', 'Mixed charts']],
  2: [['opinion', 'Opinion'], ['discussion', 'Discussion'], ['advantages', 'Advantages and disadvantages'],
      ['problem', 'Causes and solutions'], ['positive', 'Positive or negative'], ['two-part', 'Two-part question']],
};
const typeName = (t: Task, type: string) => MODEL_TYPES[t].find(x => x[0] === type)?.[1] ?? type;
// each book is a file of its own, fetched when its library opens (named WritingPage-models-…
// so the Writing passcode covers it: see vite.config.ts)
const bookCache: Partial<Record<Task, ModelEssay[]>> = {};
const loadBook = (t: Task) => (t === 1 ? import('./models-book-task1.json') : import('./models-book.json')).then(m => {
  const raw = m.default as ModelEssay[];
  // the PDF numbers the reports 17–26, among the essays; on the site Task 1 counts from 1
  return (bookCache[t] = t === 1 ? raw.map((e, i) => ({ ...e, id: String(i + 1), n: i + 1 })) : raw);
});

function useBook(t: Task) {
  const [book, setBook] = useState(bookCache[t]);
  const [failed, setFailed] = useState(false);
  useEffect(() => { if (!book) loadBook(t).then(setBook, () => setFailed(true)); }, [book, t]);
  return { book, failed };
}

function Models({ task, n }: { task: Task; n?: string }) {
  const { book, failed } = useBook(task);
  const e = n ? book?.find(x => x.id === n) : undefined;
  if (failed) return <section className="wrap pg"><p className="wr-n">The model answers could not be loaded. Check your connection and reload the page.</p></section>;
  if (!book) return <section className="wrap pg"><p className="wr-n" aria-live="polite">Loading the model answers…</p></section>;
  if (n && e) return <ModelEssayPage task={task} e={e} book={book} />;
  return <ModelList task={task} book={book} />;
}

const LIB: Record<Task, { kick: string; lead: (n: number) => string; find: string; unit: string }> = {
  1: { kick: 'Academic Task 1', unit: 'reports', lead: n => `${n} band 9 reports. The language of describing data is highlighted: trends, comparisons, locations and stages.`,
       find: 'Search a visual or phrase: table, map, surged sharply…' },
  2: { kick: 'Task 2 · Build the essay', unit: 'essays', lead: n => `${n} band 9 essays. Collocations and expressions worth stealing are highlighted.`,
       find: 'Search a topic or phrase: education, environment, take a toll on…' },
};

function ModelList({ task, book }: { task: Task; book: ModelEssay[] }) {
  const [q, setQ] = useState('');
  const [type, setType] = useState('');
  const L = LIB[task];
  const text = q.trim().toLowerCase();
  const list = book.filter(e => (!type || e.type === type) && (!text || e.q.toLowerCase().includes(text) || e.paras.some(p => p.toLowerCase().includes(text))));
  return (
    <section className="wrap pg">
      <Head kick={L.kick} icon={`writing-task${task}`} title="Model answers" lead={L.lead(book.length)} />
      <div className="wr-lib-tools">
        <input className="fld" type="search" value={q} onChange={ev => setQ(ev.target.value)} placeholder={L.find} aria-label="Search the model answers" />
        <div className="wr-seg wr-lib-types" role="group" aria-label={task === 1 ? 'Kind of visual' : 'Essay type'}>
          <button type="button" aria-pressed={!type} onClick={() => setType('')}>All <small>{book.length}</small></button>
          {MODEL_TYPES[task].map(([id, name]) => (
            <button key={id} type="button" aria-pressed={type === id} onClick={() => setType(type === id ? '' : id)}>{name} <small>{book.filter(x => x.type === id).length}</small></button>
          ))}
        </div>
      </div>
      <p className="wr-lib-count" aria-live="polite">{list.length === book.length ? `${list.length} ${L.unit}` : `${list.length} of ${book.length} ${L.unit}`}</p>
      {list.length ? (
        <ol className="wr-lib">
          {list.map(e => (
            <li key={e.id}>
              <a href={`#task${task}/models/${e.id}`}>
                <span className="wr-lib-n">{e.n}</span>
                <span className="wr-lib-b"><small>{typeName(task, e.type)}</small><span>{e.q}</span></span>
              </a>
            </li>
          ))}
        </ol>
      ) : <p className="wr-n">Nothing matches. Try a shorter word.</p>}
    </section>
  );
}

function ModelEssayPage({ task, e, book }: { task: Task; e: ModelEssay; book: ModelEssay[] }) {
  const unit = task === 1 ? 'Report' : 'Essay';
  return (
    <section className="wrap pg">
      <Head kick={`Model answer · ${unit} ${e.n}`} icon={`writing-task${task}`} title={typeName(task, e.type)} lead={`${e.wc} words · Band 9`} />
      <div className="wr-lesson">
        <div className="wr-q"><p className="wr-q-k">{task === 1 ? 'The visual' : 'The question'}</p><p>{e.q}</p></div>
        <div className="wr-essay wr-model">{e.paras.map((p, i) => <p key={i}><Marked text={p} /></p>)}</div>
        {e.keys.length > 0 && <Block title="Key collocations"><ul className="wr-keys">{e.keys.map(k => <li key={k}>{k}</li>)}</ul></Block>}
        <p><a className="wr-dec-go" href={`#task${task}/models`}>← All model answers</a></p>
      </div>
      <LessonNav base={`task${task}/models`} icon={`writing-task${task}`} items={book.map(x => ({ id: x.id, name: `${unit} ${x.n} · ${typeName(task, x.type)}` }))} current={e.id} />
    </section>
  );
}

/** the way into a model-answer library: a tile of its own */
const ModelsLink = ({ task }: { task: Task }) => (
  <nav className="wr-mark" aria-label="Model answers">
    <a className="tc" href={`#task${task}/models`}>
      <span className="ti" aria-hidden="true"><Emo code={task === 2 ? 'wr/models-task2' : '1f4da'} className="em em3d" /></span>
      <span className="tn"><span>Model answers<small>{MODEL_COUNT[task]} band 9 {task === 1 ? 'reports' : 'essays'}, language highlighted</small></span></span>
    </a>
  </nav>
);

/** the seven skill lessons, as tiles on the Task 2 page */
const SkillTiles = () => (
  <section className="wr-skills-wrap" aria-labelledby="wr-skills-h">
    <h3 className="wr-h" id="wr-skills-h">Build the essay</h3>
    <nav className="wr-skills" aria-label="Essay skills">
      {SKILLS.map(s => (
        <a key={s.id} className="tc" href={`#task2/${s.id}`}>
          <span className="ti" aria-hidden="true"><Emo code={s.icon} className="em em3d" /></span>
          <span className="tn"><span>{s.name}<small>{s.sub}</small></span></span>
        </a>
      ))}
    </nav>
  </section>
);

function SkillLesson({ s }: { s: Skill }) {
  const n = s.model.map(m => m.text.replace(/\[\[|\]\]/g, '')).join(' ').split(/\s+/).filter(Boolean).length;
  return (
    <div className="wr-lesson" key={s.id}>
      <p className="wr-intro">{s.intro}</p>
      <Block title="The formula"><Structure steps={s.formula} /></Block>
      <section className="wr-block">
        <h3 className="wr-h">Model {s.count && <span className="wr-band">{n} words</span>}</h3>
        <div className="wr-q"><p className="wr-q-k">The question</p><p>{SKILL_Q}</p></div>
        <div className="wr-essay">
          {s.model.map(p => <div className="wr-para" key={p.role}><p className="wr-role">{p.role}</p><p><Marked text={p.text} /></p></div>)}
        </div>
        {s.modelNote && <p className="wr-dec-note">{s.modelNote}</p>}
      </section>
      <Block title={s.langTitle ?? 'Useful language'}><Lang list={s.lang} /></Block>
      <Block title="Band 6 → band 9"><Upgrades list={s.upgrades} /></Block>
      <Block title="Common mistakes"><ul className="wr-traps">{s.traps.map(t => <li key={t}>{t}</li>)}</ul></Block>
    </div>
  );
}

function Task2({ tab, sub }: { tab?: string; sub?: string }) {
  if (tab === 'models') return <Models task={2} n={sub} />;
  const l = TASK2.find(x => x.id === tab);
  const chain2 = [...TASK2, { id: 'marking', name: 'How Task 2 is marked' }];
  const sk = SKILLS.find(x => x.id === tab);
  if (sk) return (
    <section className="wrap pg">
      <Head kick="Task 2 · Build the essay" icon="writing-task2" title={sk.name} lead={sk.sub} />
      <SkillLesson s={sk} />
      <LessonNav base="task2" icon="writing-task2" items={SKILLS} current={sk.id} />
    </section>
  );
  if (l) return (
    <section className="wrap pg">
      <Head kick="Task 2 · 40 minutes" icon="writing-task2" title={l.name} lead={l.sub} />
      <Lesson2 l={l} />
      <LessonNav base="task2" icon="writing-task2" items={chain2} current={l.id} />
    </section>
  );
  if (tab === 'marking') return (
    <section className="wrap pg">
      <Head kick="Task 2" icon="writing-task2" title="How Task 2 is marked" lead="The four criteria, and what separates band 7 from band 9." />
      <Marking list={MARK2} />
      <LessonNav base="task2" icon="writing-task2" items={chain2} current="marking" />
    </section>
  );
  return (
    <section className="wrap pg">
      <Head kick="Task 2 · 40 minutes" icon="writing-task2" title="Task 2" lead="Five essay types. Learn to spot each one, take a position, and build it in five paragraphs." />
      <div className="wr-links">
        <MarkingLink href="#task2/marking" title="How Task 2 is marked" />
        <ModelsLink task={2} />
      </div>
      <SkillTiles />
      <Guide2 />
    </section>
  );
}

function Lesson2({ l }: { l: Task2Lesson }) {
  return (
    <div className="wr-lesson" key={l.id}>
      <p className="wr-intro">{l.intro}</p>
      <section className="wr-block">
        <h3 className="wr-h">How to spot it</h3>
        <ul className="wr-spot">{l.spot.map(s => <li key={s}>{s}</li>)}</ul>
      </section>
      <section className="wr-block"><h3 className="wr-h">Your position</h3><p className="wr-p">{l.position}</p></section>
      <section className="wr-block"><h3 className="wr-h">The structure</h3><Structure steps={l.steps} /></section>
      <section className="wr-block">
        <h3 className="wr-h">Teacher's tips</h3>
        <ul className="wr-traps wr-tips">{l.tips.map(t => <li key={t}>{t}</li>)}</ul>
      </section>
      <ModelAnswer m={l.model} task={2} />
    </div>
  );
}

/* ------------------------------------------------------------------ vocabulary */

function Vocab({ tab }: { tab?: string }) {
  const [q, setQ] = useState('');
  const cur = VOCAB.some(t => t.id === tab) ? tab! : VOCAB[0].id;
  const needle = q.trim().toLowerCase();
  const rows = needle
    ? VOCAB.flatMap(t => t.items.filter(x => (x.c + ' ' + x.m + ' ' + x.ex).toLowerCase().includes(needle)).map(x => ({ ...x, theme: t.name })))
    : VOCAB.find(t => t.id === cur)!.items.map(x => ({ ...x, theme: '' }));
  return (
    <section className="wrap pg">
      <Head kick="Collocations by topic" icon="writing-vocabulary" title="Vocabulary" lead="The word partnerships examiners reward, each in a sentence you could put in an essay.">
        <input className="fld" type="search" placeholder="Search collocations…" aria-label="Search collocations" autoComplete="off" value={q} onChange={e => setQ(e.target.value)} />
      </Head>
      {!needle && <Tabs base="vocab" items={VOCAB} current={cur} label="Topic" />}
      {needle && <p className="wr-found">{rows.length ? `${rows.length} found` : 'Nothing found. Try another word.'}</p>}
      <ol className="wr-words">
        {rows.map(x => (
          <li key={x.theme + x.c}>
            <p><b className="hlw">{x.c}</b>{x.theme && <small className="wr-tag">{x.theme}</small>}</p>
            <p className="wr-m">{x.m}</p>
            <p className="wr-ex">{x.ex}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ linking and grammar */

function Linking({ tab }: { tab?: string }) {
  const items = [{ id: 'words', name: 'Linking words' }, { id: 'grammar', name: 'Grammar for band 7+' }, { id: 'errors', name: 'Common errors' }];
  const cur = items.some(i => i.id === tab) ? tab! : 'words';
  return (
    <section className="wrap pg">
      <Head kick="Two of the four criteria" icon="writing-cohesion" title="Cohesion and grammar" lead="Connect your ideas naturally, vary your sentences, and stop losing marks to the same small errors." />
      <Tabs base="linking" items={items} current={cur} label="Cohesion and grammar" />
      {cur === 'words' && (
        <div className="wr-lesson">
          <p className="wr-intro">Linking words are marked under Coherence and Cohesion. The examiner rewards linkers that fit the meaning, not how many you use: one well-chosen "however" beats five "moreover"s.</p>
          <div className="wr-cards">
            {LINKS.map(g => (
              <section key={g.name}>
                <h3>{g.name}</h3>
                <p className="wr-ws">{g.words}</p>
                <p className="wr-ex">{g.ex}</p>
                {g.note && <p className="wr-n">{g.note}</p>}
              </section>
            ))}
          </div>
        </div>
      )}
      {cur === 'grammar' && (
        <div className="wr-lesson">
          <p className="wr-intro">Band 7 needs "a variety of complex structures" and many error-free sentences. These eight structures give you that range. Use each where it fits the idea, never just to show off.</p>
          <div className="wr-cards">
            {GRAMMAR.map(g => (
              <section key={g.name}>
                <h3>{g.name}</h3>
                <p className="wr-ws">{g.pattern}</p>
                <p className="wr-ex">{g.ex}</p>
                <p className="wr-n">{g.use}</p>
              </section>
            ))}
          </div>
        </div>
      )}
      {cur === 'errors' && (
        <div className="wr-lesson">
          <p className="wr-intro">The errors I correct most often in students' essays. Each one costs marks in Lexical Resource or Grammatical Range and Accuracy, and each is easy to fix once you notice it.</p>
          <ol className="wr-fix">
            {ERRORS.map(f => (
              <li key={f.wrong}>
                <p className="wr-wrong"><span aria-label="Wrong">✗</span>{f.wrong}</p>
                <p className="wr-right"><span aria-label="Better">✓</span>{f.right}</p>
                <p className="wr-n">{f.why}</p>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
