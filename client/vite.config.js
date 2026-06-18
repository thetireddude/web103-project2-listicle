import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    port: 5173,
    proxy: {
      '^/coffees': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      '^/coffee/': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
  plugins: [
    {
      name: 'slug-rewrite',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const url = req.url.split('?')[0]
          const isAsset = url.includes('.')
          const isKnownRoute =
            url === '/' ||
            url === '/coffee.html' ||
            url === '/404.html' ||
            url.startsWith('/coffees') ||
            url.startsWith('/coffee/') ||
            url.startsWith('/scripts/') ||
            url.startsWith('/@') ||
            url.startsWith('/node_modules/')

          if (!isAsset && !isKnownRoute) {
            req.url = '/coffee.html'
          }
          next()
        })
      },
    },
  ],
})
