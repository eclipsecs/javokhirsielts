/**
 * Passcode lock for the Speaking and Writing platforms (Netlify Edge Function).
 *
 * Runs on Netlify before anything is sent, so locked content never reaches the browser:
 * the two pages, and the files that hold their content (the SpeakingPage / WritingPage
 * bundles). Shared stylesheets stay public: they hold no lesson content. The rest of the site stays public.
 *
 * Each platform has its own passcode, set in Netlify's environment variables:
 *   Speaking: SPEAKING_PASSCODE (or SITE_PASSCODE, the original single passcode)
 *   Writing:  WRITING_PASSCODE
 * Each gets its own cookie, so opening one does not open the other. Changing a passcode
 * (and redeploying) locks everyone out of that platform, because the cookie holds a hash of it.
 * Local `npm run dev` does not run this file, so the lock only exists on Netlify.
 */

import { LB, LW, LD } from '../lib/brand-paths.ts';

export const config = {
  path: [
    '/speaking',
    '/speaking/*',
    '/writing',
    '/writing/*',
    '/assets/SpeakingPage-*',
    '/assets/WritingPage-*',
    // not speaking-*.css: it is only styling, and the Writing platform loads it too
  ],
};

const DAYS = 30;
const LOCKED_FILE = /^\/assets\/(?:SpeakingPage|WritingPage)-/;

type Platform = 'speaking' | 'writing';
const which = (path: string): Platform => (/^\/(?:writing|assets\/WritingPage-)/.test(path) ? 'writing' : 'speaking');
const NAME: Record<Platform, string> = { speaking: 'Speaking Platform', writing: 'Writing Platform' };
const passcodeFor = (p: Platform) => (p === 'writing' ? env('WRITING_PASSCODE') : env('SPEAKING_PASSCODE') || env('SITE_PASSCODE'));

type Context = { next: () => Promise<Response> };
// Netlify's runtime global; read through globalThis so the project's type check doesn't need Netlify's types
const env = (k: string): string => (globalThis as any).Netlify?.env?.get(k) ?? '';

async function token(p: Platform, code: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`javokhirsielts:${p}:${code}`));
  return [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, '0')).join('');
}

/** Compares without stopping at the first difference, so timing gives nothing away. */
function same(a: string, b: string) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

function cookie(req: Request, name: string) {
  for (const part of (req.headers.get('cookie') ?? '').split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return decodeURIComponent(v.join('='));
  }
  return '';
}

export default async function platformLock(req: Request, context: Context) {
  const url = new URL(req.url);
  const platform = which(url.pathname);
  const COOKIE = `${platform}_pass`;
  const code = passcodeFor(platform);
  const isFile = LOCKED_FILE.test(url.pathname);

  // no passcode set on Netlify for this platform: stay locked rather than open
  if (!code) return isFile ? new Response('Locked', { status: 401 }) : gate(platform, url, 'This platform is not open yet.', 503);

  const good = await token(platform, code);
  if (same(cookie(req, COOKIE), good)) {
    if (!isFile) return context.next();
    // an unlocked platform file: the student's browser may keep it (its name changes with every build),
    // but 'private' stops any shared cache on the way from storing it for people without the passcode
    const res = await context.next();
    if (!res.ok) return res;
    const headers = new Headers(res.headers);
    headers.set('cache-control', 'private, max-age=31536000, immutable');
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
  }
  if (isFile) return new Response('Locked', { status: 401, headers: { 'cache-control': 'no-store' } });

  if (req.method === 'POST') {
    const form = await req.formData().catch(() => null);
    const tried = String(form?.get('passcode') ?? '').trim();
    if (tried && same(await token(platform, tried), good)) {
      return new Response(null, {
        status: 303,
        headers: {
          location: url.pathname + url.search,
          'set-cookie': `${COOKIE}=${good}; Path=/; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`,
          'cache-control': 'no-store',
        },
      });
    }
    await new Promise(r => setTimeout(r, 900)); // slows down guessing
    return gate(platform, url, 'That passcode is not right. Please try again.', 401);
  }
  return gate(platform, url, '', 401);
}

const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** What each lock page shows: three of the platform's own posters, and what is inside. */
const LOOK: Record<Platform, { posters: string[]; facts: string[]; line: string }> = {
  speaking: {
    posters: ['family.webp', 'part3.webp', 'homes.webp'],
    facts: ['92 topics', '289 Part 3 questions', 'Model answers'],
    line: 'Topics, model answers and Part 3 practice for band 7 and above.',
  },
  writing: {
    posters: ['w-line-graph.webp', 'w-opinion.webp', 'w-pie-chart.webp'],
    facts: ['Task 1 and Task 2', 'Band 8+ models', 'Linking and grammar'],
    line: 'Task 1 and Task 2 lessons with band 8+ model answers.',
  },
};

const LOCK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="2.6"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/><circle cx="12" cy="15.5" r="1.3" fill="currentColor" stroke="none"/></svg>';
const EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="o" d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle class="o" cx="12" cy="12" r="3"/><path class="c" d="M3 3l18 18M10.6 5.6A9.7 9.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-3 3.8M6.4 6.5C3.9 8.2 2.5 12 2.5 12s3.5 6.5 9.5 6.5a9.4 9.4 0 0 0 4.2-1M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';

function gate(platform: Platform, url: URL, error: string, status: number) {
  const name = NAME[platform], look = LOOK[platform];
  const closed = status === 503;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>${name} · Javokhir's IELTS</title>
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" type="image/png" sizes="192x192" href="/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@700;800&family=Inter:wght@400;500;600;700;800&display=swap">
<style>
:root{color-scheme:light dark;--bg:#fbfbfd;--card:#fff;--ink:#1a1d2b;--sub:#5b6072;--mut:#8a8fa3;--line:#e3e6ef;--field:#f4f6fb;--blue:#2f7de1;--blue-dk:#1f5fb8;--stage:#eef4fd;--stage2:#dfeafb;--bad:#c2410c;--dot:#2f7de1}
@media (prefers-color-scheme:dark){:root{--bg:#0f1119;--card:#171a26;--ink:#eef0f7;--sub:#a3a8ba;--mut:#7d8296;--line:#2a2e3e;--field:#11131c;--blue:#5ca2ff;--blue-dk:#2f6fc4;--stage:#151c2e;--stage2:#1b2540;--bad:#fb923c;--dot:#5cc8ff}}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;min-height:100dvh;display:grid;place-items:center;padding:28px 18px;background:var(--bg);color:var(--ink);font:16px/1.55 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased;
--grid:color-mix(in srgb,var(--line) 45%,transparent);background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:64px 64px;background-position:center}
.sheet{width:100%;max-width:940px;display:grid;grid-template-columns:1.05fr 1fr;background:var(--card);border-radius:28px;overflow:hidden;box-shadow:0 0 0 1px var(--line),0 40px 80px -40px #1a2b5a55;animation:rise .5s cubic-bezier(.2,.8,.2,1) both}
@keyframes rise{from{opacity:0;transform:translateY(14px)}}

/* the stage: the platform's posters, fanned like a hand of cards */
.stage{position:relative;padding:40px 36px 34px;background:radial-gradient(120% 90% at 50% 0%,var(--stage2),var(--stage) 70%);display:flex;flex-direction:column;justify-content:space-between;min-height:520px;overflow:hidden}
.fan{position:relative;height:330px;margin:14px 0 10px}
.fan img{position:absolute;left:50%;top:14px;width:172px;aspect-ratio:150/206;object-fit:cover;border-radius:6px;box-shadow:0 0 0 1px #0000000d,0 18px 34px -14px #0b1a3a66;transform-origin:50% 120%;transition:transform .45s cubic-bezier(.2,.8,.2,1)}
.fan img:nth-child(1){transform:translateX(-50%) rotate(-14deg) translateX(-34px)}
.fan img:nth-child(2){transform:translateX(-50%) translateY(-10px);z-index:2}
.fan img:nth-child(3){transform:translateX(-50%) rotate(14deg) translateX(34px)}
.sheet:hover .fan img:nth-child(1){transform:translateX(-50%) rotate(-18deg) translateX(-46px)}
.sheet:hover .fan img:nth-child(3){transform:translateX(-50%) rotate(18deg) translateX(46px)}
.lock{position:absolute;z-index:3;left:50%;top:262px;transform:translateX(-50%);width:58px;height:58px;border-radius:18px;display:grid;place-items:center;color:#fff;background:linear-gradient(160deg,var(--blue),var(--blue-dk));box-shadow:0 0 0 5px var(--card),0 10px 22px -6px #1f5fb8aa}
.lock svg{width:28px;height:28px}
.stage .k{margin:0;font-size:12px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:var(--blue)}
.stage .line{margin:6px 0 16px;color:var(--sub);font-size:15px;max-width:32ch}
.facts{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}
.facts li{font-size:13px;font-weight:600;padding:6px 12px;border-radius:999px;background:var(--card);box-shadow:0 0 0 1px var(--line);color:var(--ink)}

/* the form */
.form{padding:40px 40px 34px;display:flex;flex-direction:column}
.wm{display:inline-flex;color:var(--ink);text-decoration:none;width:150px;margin-bottom:auto}
.wm svg{width:100%;height:auto}
.wm .ld{fill:var(--dot)}
.badge{display:inline-flex;align-items:center;gap:7px;margin:42px 0 12px;font-size:12px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:var(--blue)}
.badge::before{content:"";width:7px;height:7px;border-radius:50%;background:currentColor;box-shadow:0 0 0 3px color-mix(in srgb,currentColor 22%,transparent)}
h1{margin:0 0 10px;font:800 clamp(30px,4vw,38px)/1.1 "Hanken Grotesk",Inter,system-ui,sans-serif;letter-spacing:-.025em}
.lead{margin:0 0 26px;color:var(--sub)}
label{display:block;font-size:14px;font-weight:600;margin-bottom:8px}
.field{position:relative}
input{width:100%;height:54px;padding:0 54px 0 18px;border-radius:14px;border:0;box-shadow:inset 0 0 0 1.5px var(--line);background:var(--field);color:var(--ink);font:inherit;font-size:17px;letter-spacing:.06em;transition:box-shadow .15s}
input::placeholder{letter-spacing:0;color:var(--mut)}
input:focus{outline:none;box-shadow:inset 0 0 0 2px var(--blue),0 0 0 4px color-mix(in srgb,var(--blue) 16%,transparent)}
.bad input{box-shadow:inset 0 0 0 2px var(--bad);animation:shake .42s}
@keyframes shake{20%,60%{transform:translateX(-7px)}40%,80%{transform:translateX(7px)}}
.eye{position:absolute;right:7px;top:7px;width:40px;height:40px;border:0;border-radius:10px;background:transparent;color:var(--mut);cursor:pointer;display:grid;place-items:center}
.eye:hover{color:var(--ink);background:color-mix(in srgb,var(--line) 60%,transparent)}
.eye svg{width:21px;height:21px}.eye .c{display:none}.eye[aria-pressed=true] .o{display:none}.eye[aria-pressed=true] .c{display:inline}
.caps{display:none;margin:8px 0 0;font-size:13px;font-weight:600;color:var(--bad)}.caps.on{display:block}
.go{margin-top:16px;width:100%;height:54px;border:0;border-radius:14px;background:var(--blue);color:#fff;font:inherit;font-size:16px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;box-shadow:0 4px 0 var(--blue-dk),0 12px 24px -10px color-mix(in srgb,var(--blue) 70%,transparent);transition:transform .12s,box-shadow .12s,filter .15s}
.go:hover{filter:brightness(1.07)}.go:active{transform:translateY(3px);box-shadow:0 1px 0 var(--blue-dk)}
.go .ar{transition:transform .2s}.go:hover .ar{transform:translateX(3px)}
.go[disabled]{cursor:progress;filter:saturate(.7) brightness(.95)}
.spin{display:none;width:18px;height:18px;border-radius:50%;border:2.5px solid #ffffff66;border-top-color:#fff;animation:sp .7s linear infinite}
.go[disabled] .spin{display:block}.go[disabled] .ar{display:none}
@keyframes sp{to{transform:rotate(1turn)}}
.e{margin:12px 0 0;color:var(--bad);font-size:14px;font-weight:600}
.foot{margin-top:26px;padding-top:20px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:14px}
.foot a{color:var(--sub);text-decoration:none}.foot a:hover{color:var(--blue)}
.foot b{color:var(--blue);font-weight:600}
:focus-visible{outline:2px solid var(--blue);outline-offset:3px}

@media (max-width:760px){
  body{padding:16px 12px;place-items:start center}
  .sheet{grid-template-columns:1fr;border-radius:24px}
  .stage{min-height:0;padding:20px 24px 6px}
  .about{display:none}
  .fan{height:168px;margin:0}
  .fan img{width:92px;top:6px}
  .lock{top:116px;width:46px;height:46px;border-radius:14px}.lock svg{width:23px;height:23px}
  .form{padding:26px 24px 26px}
  .badge{margin-top:22px}
  .form{padding-top:22px}
  .wm{width:128px}
}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style></head><body>
<main class="sheet">
  <section class="stage" aria-hidden="true">
    <div class="fan">${look.posters.map(p => `<img src="/img/posters/${p}" alt="" loading="eager">`).join('')}</div>
    <span class="lock">${LOCK_ICON}</span>
    <div class="about"><p class="k">What's inside</p><p class="line">${look.line}</p>
    <ul class="facts">${look.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>
  </section>
  <section class="form">
    <a class="wm" href="/" aria-label="Javokhir's IELTS, home page"><svg viewBox="20 22 1228 275" aria-hidden="true"><path d="${LB}" fill="currentColor" fill-rule="evenodd"/><path d="${LW}" fill="currentColor" fill-rule="evenodd"/><path class="ld" d="${LD}"/></svg></a>
    <p class="badge">Students only</p>
    <h1>${name}</h1>
    ${closed
      ? `<p class="lead">This platform is not open yet. Please check back soon.</p>`
      : `<p class="lead">Enter the passcode your teacher gave you to open the ${name}.</p>
    <form method="post" action="${esc(url.pathname + url.search)}" class="${error ? 'bad' : ''}" id="f">
      <label for="pc">Passcode</label>
      <div class="field">
        <input id="pc" name="passcode" type="password" autocomplete="current-password" placeholder="Enter your passcode" required autofocus spellcheck="false" autocapitalize="off"${error ? ' aria-invalid="true" aria-describedby="err"' : ''}>
        <button class="eye" type="button" aria-label="Show passcode" aria-pressed="false" id="eye">${EYE}</button>
      </div>
      <p class="caps" id="caps">Caps Lock is on. Passcodes are case-sensitive.</p>
      <button class="go" type="submit" id="go"><span class="tx">Open the platform</span><span class="ar" aria-hidden="true">→</span><span class="spin" aria-hidden="true"></span></button>
      ${error ? `<p class="e" id="err" role="alert">${esc(error)}</p>` : ''}
    </form>`}
    <div class="foot">
      <a href="/">← Back to the homepage</a>
      <a href="https://t.me/javokhirsielts" target="_blank" rel="noopener noreferrer">No passcode? <b>Ask on Telegram</b></a>
    </div>
  </section>
</main>
<script>
(function(){var i=document.getElementById('pc'),e=document.getElementById('eye'),c=document.getElementById('caps'),f=document.getElementById('f'),g=document.getElementById('go');if(!i)return;
e.addEventListener('click',function(){var s=i.type==='password';i.type=s?'text':'password';e.setAttribute('aria-pressed',String(s));e.setAttribute('aria-label',s?'Hide passcode':'Show passcode');i.focus()});
function k(v){if(v.getModifierState)c.classList.toggle('on',v.getModifierState('CapsLock'))}i.addEventListener('keydown',k);i.addEventListener('keyup',k);
i.addEventListener('input',function(){f.classList.remove('bad')});
f.addEventListener('submit',function(){g.disabled=true;g.querySelector('.tx').textContent='Checking…'});
window.addEventListener('pageshow',function(){g.disabled=false;g.querySelector('.tx').textContent='Open the platform'})})();
</script>
</body></html>`;
  return new Response(html, {
    status,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' },
  });
}
