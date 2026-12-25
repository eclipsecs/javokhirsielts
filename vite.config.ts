import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          // the Part 3 book and the Writing model answers are files of their own; naming them
          // SpeakingPage-… / WritingPage-… keeps them behind each platform's passcode
          // (netlify/edge-functions/platform-lock.ts locks /assets/SpeakingPage-* and /assets/WritingPage-*)
          chunkFileNames: (c) =>
            c.name.includes('part3-book') ? 'assets/SpeakingPage-part3-[hash].js'
            : c.name.includes('models-book-task1') ? 'assets/WritingPage-models1-[hash].js'
            : c.name.includes('models-book') ? 'assets/WritingPage-models-[hash].js'
            : 'assets/[name]-[hash].js',
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
