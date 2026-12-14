// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // canonical・sitemap・RSS が全てここに追従する
  site: 'https://shigotomo.com',
  // Astro 7 の既定は 'jsx'。インライン要素の間の空白が落ちるので、
  // Astro 6 と同じ HTML 圧縮のままにする。
  compressHTML: true,
  vite: {
    build: {
      // Vite 8 の Lightning CSS は、既定の esnext だと
      // @media (max-width) を (width <= …) に書き換える。
      // その記法を知らないブラウザはクエリごと捨てるので、
      // Astro 6 と同じ min-/max- のままにする。
      cssTarget: 'chrome61',
    },
  },
  integrations: [react(), sitemap()]
});
