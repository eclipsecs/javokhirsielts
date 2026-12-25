import { memo, useEffect } from 'react';
import markup from './markup.html?raw';
import { start } from './app.js';
import './speaking.css';

let started = false;

// Dev server only: the app script can't be swapped in place, so reload the page when a Speaking file changes.
import.meta.hot?.on('vite:beforeUpdate', (p) => {
  if (p.updates.some((u) => u.path.includes('/src/speaking/'))) location.reload();
});

/**
 * The IELTS Speaking practice app (topics, model answers, vocabulary, chunks and the
 * exam room) as a page of the site. Its markup is static; the app script drives it,
 * using #topics, #questions… after /speaking for its own views.
 */
function SpeakingPage() {
  useEffect(() => {
    if (started) return;
    started = true;
    start();
  }, []);
  return <div className="sp" dangerouslySetInnerHTML={{ __html: markup }} />;
}

export default memo(SpeakingPage, () => true);
