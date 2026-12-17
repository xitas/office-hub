import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const backend = process.env.VITE_BACKEND_URL ?? 'http://127.0.0.1:8000'

// Windows only: Git Bash starts Node with a lower-case drive letter (e:\code\...) while other paths come back
// as E:\code\..., so Vite saw the same file under two names, bundled React twice (the app crashed on load) and
// the dev server kept answering "Outdated Optimize Dep". One spelling everywhere: upper-case drive letters.
const upperDrive = (p: string) => (process.platform === 'win32' ? p.replace(/^[a-z]:/, (d) => d.toUpperCase()) : p)
if (process.platform === 'win32' && process.cwd() !== upperDrive(process.cwd())) process.chdir(upperDrive(process.cwd()))
const projectDir = upperDrive(import.meta.dirname)

// https://vite.dev/config/
export default defineConfig({
  root: projectDir,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(projectDir, './src') },
  },
  build: {
    rolldownOptions: {
      output: {
        // Stable vendor chunks: cache well across deploys and keep the app chunk small.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/ },
            { name: 'ui', test: /node_modules[\\/](@base-ui|@floating-ui|cmdk|sonner|lucide-react)[\\/]/ },
            { name: 'data', test: /node_modules[\\/](@tanstack|axios|i18next|react-i18next)[\\/]/ },
          ],
        },
      },
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': { target: backend, changeOrigin: true },
      '/media': { target: backend, changeOrigin: true },
      '/ws': { target: backend.replace(/^http/, 'ws'), ws: true },
    },
  },
})
