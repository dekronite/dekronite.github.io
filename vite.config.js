import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { CONFIG } from './src/config.js'

// writes meta tags into the static html, since link scrapers do not run js
function meta() {
  const image = `${CONFIG.siteUrl}/og.png`
  const tag = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' })
  return {
    name: 'config-meta',
    transformIndexHtml: () => [
      { tag: 'title', children: CONFIG.title, injectTo: 'head' },
      { tag: 'link', attrs: { rel: 'canonical', href: `${CONFIG.siteUrl}/` }, injectTo: 'head' },
      tag({ name: 'description', content: CONFIG.description }),
      tag({ name: 'theme-color', content: CONFIG.themeColor }),
      tag({ property: 'og:type', content: 'profile' }),
      tag({ property: 'og:url', content: `${CONFIG.siteUrl}/` }),
      tag({ property: 'og:title', content: CONFIG.title }),
      tag({ property: 'og:description', content: CONFIG.description }),
      tag({ property: 'og:image', content: image }),
      tag({ property: 'og:image:width', content: '1200' }),
      tag({ property: 'og:image:height', content: '630' }),
      tag({ name: 'twitter:card', content: 'summary_large_image' }),
      tag({ name: 'twitter:title', content: CONFIG.title }),
      tag({ name: 'twitter:description', content: CONFIG.description }),
      tag({ name: 'twitter:image', content: image }),
    ],
  }
}

export default defineConfig({ plugins: [react(), tailwindcss(), meta()] })
