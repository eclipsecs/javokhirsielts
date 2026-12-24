import { Fragment, useEffect, useMemo, useState } from 'react';
import { posterSvg } from '../brand';
import '../speaking/speaking.css';
import './writing.css';
import {
  TASK1, TASK2, MARK1, MARK2, VOCAB, LINKS, GRAMMAR, ERRORS, CHECKLIST,
  type Model, type Criterion, type Task1Lesson, type Task2Lesson, type Step,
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

  const [view, tab] = route.split('/');
  const known = SECTIONS.some(s => s.id === view);
  const page = known ? view : 'home';

  // a new view opens at the top; switching tabs inside a view keeps the place
  useEffect(() => { window.scrollTo(0, 0); }, [page]);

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
      {page === 'task1' && <Task1 tab={tab} />}
      {page === 'task2' && <Task2 tab={tab} />}
      {page === 'vocab' && <Vocab tab={tab} />}
      {page === 'linking' && <Linking tab={tab} />}
    </div>
  );
}

/* ------------------------------------------------------------------ home */

function Home() {
  const road = useMemo(() => [
    ...TASK1.map((l, i) => ({ href: `#task1/${l.id}`, name: l.name, sub: `Task 1 · ${l.sub}`, svg: l.cover ? coverSvg(l.cover[0], l.name, 1, l.cover[1]) : posterSvg(i, l.name, l.hue) })),
    ...TASK2.map((l, i) => ({ href: `#task2/${l.id}`, name: l.name, sub: `Task 2 · ${l.sub}`, svg: l.cover ? coverSvg(l.cover[0], l.name, 2, l.cover[1]) : posterSvg(i + 6, l.name, l.hue) })),
  ], []);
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
            <div className="sh"><h2>The road to band 9</h2><span className="cnt">{road.length} Lessons</span></div>
            <div className="posts">
              {road.map(p => (
                <a key={p.href} className="post" href={p.href}>
                  <span className="pv" dangerouslySetInnerHTML={{ __html: p.svg }} />
                  <b>{p.name}</b><small>{p.sub}</small>
                </a>
              ))}
            </div>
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

function Task1({ tab }: { tab?: string }) {
  const items = [...TASK1.map(l => ({ id: l.id, name: l.name })), { id: 'marking', name: 'How it is marked' }];
  const cur = items.some(i => i.id === tab) ? tab! : TASK1[0].id;
  const l = TASK1.find(x => x.id === cur);
  return (
    <section className="wrap pg">
      <Head kick="Academic Task 1 · 20 minutes" icon="writing-task1" title="Task 1" lead="Six kinds of visual, one clear method: introduce, give an overview, then report the key features." />
      <Tabs base="task1" items={items} current={cur} label="Kind of visual" />
      {l ? <Lesson1 l={l} /> : <Marking list={MARK1} />}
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

/* ------------------------------------------------------------------ Task 2 */

function Task2({ tab }: { tab?: string }) {
  const items = [...TASK2.map(l => ({ id: l.id, name: l.name })), { id: 'marking', name: 'How it is marked' }];
  const cur = items.some(i => i.id === tab) ? tab! : TASK2[0].id;
  const l = TASK2.find(x => x.id === cur);
  return (
    <section className="wrap pg">
      <Head kick="Task 2 · 40 minutes" icon="writing-task2" title="Task 2" lead="Five essay types. Learn to spot each one, take a position, and build it in five paragraphs." />
      <Tabs base="task2" items={items} current={cur} label="Essay type" />
      {l ? <Lesson2 l={l} /> : <Marking list={MARK2} />}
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
