/*
 * Reading, Listening and Writing practice.
 *
 * To add one:
 *   1. Put the file in public/files/reading/, public/files/listening/ or public/files/writing/
 *   2. Add an entry to the right list below. The page shows them in this order.
 *        { title: 'The history of glass', note: 'Passage 2 · 13 questions', file: '/files/reading/glass.html' },
 *
 *   A plain .mp3 file gets a player right on the page.
 */
/** `icon` (optional): an emoji file name in public/img/emoji/ without .svg, e.g. '1f4b0' (💰).
 *  For Task 1 reports use 'chart-line', 'chart-bar' or 'chart-pie'. */
export type PracticeFile = { title: string; file: string; note?: string; icon?: string };

export const readingFiles: PracticeFile[] = [
  {
    title: 'Stradivari, Halley VI, Hidcote',
    note: 'Academic · 3 passages · 40 questions · 60 minutes, marked instantly',
    file: '/files/reading/stradivari-halley-hidcote.html',
  },
];

export const listeningFiles: PracticeFile[] = [
  {
    title: 'Listening Marathon: Day 1',
    note: '4 sections with audio · 40 questions · 40 minutes, marked with a band score',
    file: '/files/listening/day-1/index.html',
  },
];

export const writingFiles: PracticeFile[] = [
  { title: 'Wealth and helping others', icon: '1f4b0', note: 'Task 2 · Agree or disagree · 381 words', file: '/files/writing/essay-wealth-helping-others/index.html' },
  { title: 'Students avoiding science', icon: '1f52c', note: 'Task 2 · Causes and effects · 311 words', file: '/files/writing/essay-students-avoiding-science/index.html' },
  { title: 'Gap year before university', icon: '2708', note: 'Task 2 · Advantages and disadvantages · 364 words', file: '/files/writing/essay-gap-year/index.html' },
  { title: 'Football attendance in Europe', icon: 'chart-line', note: 'Task 1 · Line graph · 175 words', file: '/files/writing/report-football-attendance/index.html' },
  { title: 'Water use in Australia', icon: 'chart-pie', note: 'Task 1 · Pie and bar charts · 157 words', file: '/files/writing/report-water-australia/index.html' },
];
