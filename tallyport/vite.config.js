import { createServer, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import React from 'react'
import { renderToString } from 'react-dom/server'

// Render the same content into the production HTML for no-JS and load failures.
const readableHtml = {
  name: 'readable-html',
  apply: 'build',
  async transformIndexHtml(html) {
    const server = await createServer({ configFile: false, plugins: [react()], server: { middlewareMode: true }, appType: 'custom' })
    try {
      const { default: App } = await server.ssrLoadModule('/src/App.jsx')
      return html.replace('<div id="root"></div>', () => `<div id="root">${renderToString(React.createElement(App))}</div>`)
    } finally { await server.close() }
  },
}
export default defineConfig({ plugins: [react(), readableHtml] })
