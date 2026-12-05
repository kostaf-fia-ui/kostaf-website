import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import adminHandler from './api/admin'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'CMS_')
  Object.assign(process.env, env)
  if (mode === 'development') process.env.NODE_ENV = 'development'
  return { plugins: [react(), tailwindcss(), {
    name: 'local-cms-api',
    configureServer(server) {
      server.middlewares.use('/api/admin', (req, res, next) => {
        if (!req.url) return next()
        void adminHandler(req, res)
      })
    },
  }] }
})
