<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{TITLE}} · Javokhir's IELTS</title>
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<script>/* follow the site's light/dark choice */
try{const s=localStorage.getItem('darkMode');if(s?JSON.parse(s):matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.classList.add('dark')}catch(e){}</script>
<style>
:root{color-scheme:light;--page:#fcfcfc;--soft:#f2f3f8;--line:#e3e4ec;--ink:#16181d;--sub:#5a5e6b;--kick:#c2470e;--accent:#ff8a3d;--hl:#ffc890}
.dark{color-scheme:dark;--page:#0f1014;--soft:#161821;--line:#222531;--ink:#eef0f6;--sub:#8d95b0;--kick:#ffd400;--accent:#ffd400;--hl:#ffd400}
*{box-sizing:border-box}
body{margin:0;background:var(--page);color:var(--ink);font:400 18px/1.75 Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.wrap{max-width:720px;margin:0 auto;padding:28px 22px 80px}
nav{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:44px;font-size:15px}
nav a{color:var(--sub);text-decoration:none;display:inline-flex;align-items:center;gap:6px}
nav a:hover{color:var(--ink)}
.dl{border:1px solid var(--line);background:var(--soft);border-radius:999px;padding:6px 14px;color:var(--ink)!important;font-weight:500}
.dl:hover{border-color:var(--sub)}
.kick{font:700 14px/1.4 "Hanken Grotesk",Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--kick);margin:0 0 10px}
h1{font:800 clamp(32px,5vw,44px)/1.12 "Hanken Grotesk",Inter,sans-serif;letter-spacing:-.015em;margin:0 0 28px}
.q{background:var(--soft);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:12px;padding:18px 22px;margin:0 0 32px;font-weight:600;line-height:1.6}
.q small{display:block;font:700 12px/1 Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--sub);margin-bottom:10px}
.chart{margin:0 0 36px;background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px}
.chart img{display:block;width:100%;height:auto;border-radius:6px}
.ans p{margin:0 0 1.15em}
.meta{display:flex;align-items:center;gap:10px;margin-top:36px;padding-top:20px;border-top:1px solid var(--line);font-size:15px;color:var(--sub)}
.meta b{background:var(--hl);color:#16181d;font-weight:600;padding:2px 10px;border-radius:6px}
</style></head><body><div class="wrap">
<nav><a href="/practice/writing">&larr; Writing</a><a class="dl" href="{{DOCX}}" download>Download .docx</a></nav>
<p class="kick">{{KICK}}</p>
<h1>{{TITLE}}</h1>
<div class="q"><small>Question</small>{{QUESTION}}</div>
{{CHART}}
<article class="ans">
{{ANSWER}}
</article>
<p class="meta"><b>{{WORDS}} words</b> Model answer by Javokhir</p>
</div></body></html>
