import { copyFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig, type Plugin } from 'vite'

const root = dirname(fileURLToPath(import.meta.url))

/** GitHub Pages는 SPA 폴백이 없어서, 없는 경로는 404.html을 그대로 돌려준다. */
function githubPagesSpaFallback(): Plugin {
  return {
    name: 'github-pages-spa-fallback',
    apply: 'build',
    closeBundle() {
      const dist = resolve(root, 'dist')
      copyFileSync(resolve(dist, 'index.html'), resolve(dist, '404.html'))
      writeFileSync(resolve(dist, '.nojekyll'), '')
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  // 프로젝트 페이지: https://sung413.github.io/pharm-one/
  // 로컬 dev(mode=development)는 루트 경로를 유지한다.
  base: mode === 'production' ? '/pharm-one/' : '/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
    dedupe: ['react', 'react-dom'],
  },
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    githubPagesSpaFallback(),
  ],
}))
