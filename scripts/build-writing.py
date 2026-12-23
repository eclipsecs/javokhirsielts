"""Turn the Word essays and reports into pages in public/files/writing/<slug>/."""
import zipfile, re, html, os, shutil, sys, json

SRC = sys.argv[1]; OUT = sys.argv[2]
PIECES = [
  # file, slug, task, short title, question type
  ('Essay 1.docx',  'essay-wealth-helping-others',  2, 'Wealth and helping others',        'Agree or disagree'),
  ('Essay 2.docx',  'essay-students-avoiding-science', 2, 'Students avoiding science',     'Causes and effects'),
  ('Essay 3.docx',  'essay-gap-year',                2, 'Gap year before university',      'Advantages and disadvantages'),
  ('Report 1.docx', 'report-football-attendance',    1, 'Football attendance in Europe',   'Line graph'),
  ('Report 2.docx', 'report-water-australia',        1, 'Water use in Australia',          'Pie and bar charts'),
]

def paras(x):
    out = []
    for p in re.findall(r'<w:p[ >].*?</w:p>', x, re.S):
        img = '<w:drawing' in p
        t = ''.join(''.join(re.findall(r'<w:t[^>]*>(.*?)</w:t>', r, re.S)) for r in re.findall(r'<w:r[ >].*?</w:r>', p, re.S))
        t = html.unescape(t).strip()
        if t or img: out.append((t, img))
    return out

PAGE = open(os.path.join(os.path.dirname(__file__), 'writing.tpl'), encoding='utf-8').read()
index = []
for fname, slug, task, short, qtype in PIECES:
    z = zipfile.ZipFile(os.path.join(SRC, fname))
    ps = paras(z.read('word/document.xml').decode('utf8'))
    d = os.path.join(OUT, slug); os.makedirs(d, exist_ok=True)
    chart = ''
    media = [n for n in z.namelist() if n.startswith('word/media/')]
    if media:
        ext = os.path.splitext(media[0])[1]
        open(os.path.join(d, 'chart' + ext), 'wb').write(z.read(media[0]))
        chart = f'<figure class="chart"><img src="chart{ext}" alt="The chart for this task"></figure>'
    shutil.copy(os.path.join(SRC, fname), os.path.join(d, f'{slug}.docx'))
    # first line is the label ("ESSAY 1"), second the question; a trailing "380 words" line is dropped
    body = [t for t, _ in ps[1:]]
    question = body[0].strip('*').strip()
    answer = [t for t in body[1:] if t and not re.fullmatch(r'\d+\s*words', t, re.I)]
    words = sum(len(re.findall(r"[A-Za-z0-9’'%,.-]+", a.replace('–', ' '))) for a in answer)
    words = sum(len(a.split()) for a in answer)
    page = (PAGE.replace('{{TITLE}}', html.escape(short))
                .replace('{{KICK}}', f'Writing Task {task} · {html.escape(qtype)}')
                .replace('{{QUESTION}}', html.escape(question))
                .replace('{{CHART}}', chart)
                .replace('{{ANSWER}}', '\n'.join(f'<p>{html.escape(a)}</p>' for a in answer))
                .replace('{{WORDS}}', str(words))
                .replace('{{DOCX}}', f'{slug}.docx'))
    open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(page)
    index.append(dict(title=short, task=task, qtype=qtype, words=words, file=f'/files/writing/{slug}/index.html'))
print(json.dumps(index, indent=1))
