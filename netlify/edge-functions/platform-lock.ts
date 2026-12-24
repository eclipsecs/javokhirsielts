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
  if (same(cookie(req, COOKIE), good)) return context.next();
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

function gate(platform: Platform, url: URL, error: string, status: number) {
  const name = NAME[platform];
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>${name} · Javokhir's IELTS</title>
<style>
:root{color-scheme:light dark;--bg:#fbfbfd;--card:#fff;--ink:#1a1d2b;--sub:#5b6072;--line:#e3e6ef;--blue:#2f7de1;--bad:#c2410c}
@media (prefers-color-scheme:dark){:root{--bg:#11131c;--card:#181b27;--ink:#eef0f7;--sub:#a3a8ba;--line:#2a2e3e;--blue:#5ca2ff;--bad:#fb923c}}
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:var(--bg);color:var(--ink);font:16px/1.5 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
--grid:color-mix(in srgb,var(--line) 45%,transparent);background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:64px 64px;background-position:center}
main{width:100%;max-width:400px;background:var(--card);border-radius:20px;padding:36px 32px 30px;box-shadow:0 0 0 1px var(--line),0 24px 48px -24px #1a2b5a40}
.k{margin:0 0 6px;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--blue)}
h1{margin:0 0 8px;font:800 28px/1.2 "Hanken Grotesk",Inter,system-ui,sans-serif;letter-spacing:-.02em}
p{margin:0 0 22px;color:var(--sub)}
label{display:block;font-size:14px;font-weight:600;margin-bottom:8px}
input{width:100%;height:50px;padding:0 16px;border-radius:12px;border:0;box-shadow:inset 0 0 0 1.5px var(--line);background:var(--bg);color:var(--ink);font:inherit;font-size:17px;letter-spacing:.08em}
input:focus{outline:none;box-shadow:inset 0 0 0 2px var(--blue)}
button{margin-top:14px;width:100%;height:50px;border:0;border-radius:12px;background:var(--blue);color:#fff;font:inherit;font-weight:700;cursor:pointer;box-shadow:0 3px 0 color-mix(in srgb,var(--blue) 70%,#000)}
button:hover{filter:brightness(1.07)}button:active{transform:translateY(2px);box-shadow:0 1px 0 color-mix(in srgb,var(--blue) 70%,#000)}
.e{margin:12px 0 0;color:var(--bad);font-size:14px;font-weight:600}
a{display:inline-block;margin-top:22px;color:var(--sub);font-size:14px;text-decoration:none}a:hover{color:var(--blue)}
</style></head><body><main>
<p class="k">Students only</p><h1>${name}</h1>
<p>Enter the passcode your teacher gave you to open the ${name}.</p>
<form method="post" action="${esc(url.pathname + url.search)}">
<label for="pc">Passcode</label>
<input id="pc" name="passcode" type="password" autocomplete="current-password" required autofocus>
<button type="submit">Open the platform</button>
${error ? `<p class="e" role="alert">${esc(error)}</p>` : ''}
</form>
<a href="/">← Back to Javokhir's IELTS</a>
</main></body></html>`;
  return new Response(html, {
    status,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' },
  });
}
