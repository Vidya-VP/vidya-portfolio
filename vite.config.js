import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Project GitHub Pages sites are served from /<repo-name>/.
  base: process.env.GITHUB_PAGES ? '/vidya-portfolio/' : '/',
  plugins: [react(), tailwindcss()],
  // Keep Vite's dependency cache out of OneDrive. OneDrive/Defender can hold
  // locks on freshly written files, which makes the optimizer's atomic rename
  // fail with EPERM on Windows.
  cacheDir: join(tmpdir(), 'vidya-patil-portfolio-vite'),
  server: {
    port: 5173,
    open: true,
  },
})
