import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { readFile, writeFile } from 'node:fs/promises'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const SURGE = 'https://signaturesuits.surge.sh'

/** The sitemap, robots and llms files are plain text in public/. Point them at the host this build ships to. */
function siteUrlInTextFiles(siteUrl: string): Plugin {
  let outDir = 'dist'
  return {
    name: 'site-url-in-text-files',
    apply: 'build',
    configResolved(c) { outDir = path.resolve(c.root, c.build.outDir) },
    async closeBundle() {
      if (siteUrl === SURGE) return
      for (const f of ['sitemap.xml', 'robots.txt', 'llms.txt']) {
        const file = path.join(outDir, f)
        const txt = await readFile(file, 'utf8').catch(() => null)
        if (txt) await writeFile(file, txt.replaceAll(SURGE, siteUrl))
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const siteUrl = (env.VITE_SITE_URL || SURGE).replace(/\/$/, '')
  return {
    // '/' for a domain root (surge); '/<repo>/' for GitHub Pages, set by the workflow
    base: env.VITE_BASE || '/',
    plugins: [react(), tailwindcss(), siteUrlInTextFiles(siteUrl)],
    resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
  }
})
