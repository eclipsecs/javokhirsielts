/*
 * Reading and Listening practice files.
 *
 * To add one:
 *   1. Put the file in public/files/reading/ or public/files/listening/
 *   2. Add a line below, for example:
 *        { title: 'Cambridge 18, Test 1', note: 'Academic reading, 3 passages', file: '/files/reading/c18-test1.pdf' },
 *      For listening you can point at an audio file (.mp3) and it gets a player on the page.
 */
export type PracticeFile = { title: string; note?: string; file: string };

export const readingFiles: PracticeFile[] = [
  {
    title: 'Full test: Stradivari, Halley VI, Hidcote',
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
