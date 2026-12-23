import { ArrowUpRight, Download } from 'lucide-react';
import { readingFiles, listeningFiles, writingFiles, type PracticeFile } from './content/practice';
import { posterSvg } from './brand';

export type Skill = 'reading' | 'listening' | 'writing';

export const SKILLS: Record<Skill, {
  label: string; icon: string; files: PracticeFile[]; scene: number; hue: number;
}> = {
  reading:   { label: 'Reading',   icon: '/img/emoji/reading.png',   files: readingFiles,   scene: 2, hue: 205 },
  listening: { label: 'Listening', icon: '/img/emoji/listening.png', files: listeningFiles, scene: 3, hue: 280 },
  writing:   { label: 'Writing',   icon: '/img/emoji/270d.svg',      files: writingFiles,   scene: 0, hue: 25 },
};
export const SKILL_ORDER: Skill[] = ['reading', 'listening', 'writing'];

const isAudio = (f: string) => /\.(mp3|m4a|wav|ogg)$/i.test(f);
const isPage = (f: string) => /\.html?$/i.test(f) || f.endsWith('/');
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;

/** The line under a poster, e.g. "3 tests" */
function summary(k: Skill) {
  const n = SKILLS[k].files.length;
  return n ? plural(n, 'test') : 'Coming soon';
}

/** The three posters: Reading, Listening, Writing */
export function SkillPosters({ onOpen }: { onOpen: (k: Skill) => void }) {
  return (
    <div className="posters">
      {SKILL_ORDER.map(k => (
        <a key={k} href={`/practice/${k}`} onClick={e => { e.preventDefault(); onOpen(k); }} className="post cursor-pointer">
          <span className="pv" dangerouslySetInnerHTML={{ __html: posterSvg(SKILLS[k].scene, SKILLS[k].label, SKILLS[k].hue) }} />
          <b>{SKILLS[k].label}</b>
          <small>{summary(k)}</small>
        </a>
      ))}
    </div>
  );
}

/** Inside one skill: every test in one list, newest first as listed in practice.ts */
export function SkillList({ skill }: { skill: Skill }) {
  const S = SKILLS[skill];
  if (S.files.length === 0)
    return (
      <p className="text-[14.5px] text-ink-300 border border-dashed border-body-400 rounded-xl px-4 py-3">
        {S.label} practice coming soon.
      </p>
    );
  return (
    <ul className="flex flex-col">
              {S.files.map(f => (
                <li key={f.file} className="flex flex-col gap-2 py-1.5">
                  <a href={f.file} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-[15px] min-h-16">
                    <span className="emoji-tile" aria-hidden="true"><img src={f.icon ? `/img/emoji/${f.icon}.svg` : S.icon} alt="" className="w-[27px] h-[27px]" /></span>
                    <span className="flex flex-col items-start gap-0.5 min-w-0">
                      <span className="brush text-lg font-medium leading-snug text-ink-800">{f.title}</span>
                      {f.note && <small className="text-[14.5px] leading-snug text-ink-300">{f.note}</small>}
                    </span>
                    {isPage(f.file)
                      ? <ArrowUpRight className="w-4 h-4 ml-auto shrink-0 text-ink-300" aria-label="Opens in a new tab" />
                      : <Download className="w-4 h-4 ml-auto shrink-0 text-ink-300" aria-label="Open or download" />}
                  </a>
                  {isAudio(f.file) && <audio controls preload="none" src={f.file} className="w-full max-w-md ml-[79px]" />}
                </li>
              ))}
            </ul>
  );
}
