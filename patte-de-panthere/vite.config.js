import { defineConfig } from 'vite'
// No React plugin: esbuild handles JSX, which keeps node_modules small on OneDrive.
export default defineConfig({ esbuild: { jsx: 'automatic' }, server: { port: 5195 } })
