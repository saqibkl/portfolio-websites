import { defineConfig, createServer } from 'vite'
import react from '@vitejs/plugin-react'
import React from 'react'
import { renderToString } from 'react-dom/server'

// Ship readable page content even when the client bundle is unavailable.
export default defineConfig({ plugins: [react(), {
  name: 'readable-static-shell',
  apply: 'build',
  async transformIndexHtml(html) {
    const renderer = await createServer({ configFile: false, plugins: [react()], server: { middlewareMode: true }, appType: 'custom' })
    try {
      const { default: App } = await renderer.ssrLoadModule('/src/App.jsx')
      return html.replace(/<!--app-html-->[\s\S]*?<!--\/app-html-->/, `<!--app-html-->${renderToString(React.createElement(App))}<!--/app-html-->`)
    } finally { await renderer.close() }
  }
}] })
