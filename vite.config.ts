import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['icone.svg'],
      manifest: {
        name: 'Parábola',
        short_name: 'Parábola',
        description: 'Filmes curtos e séries cristãs para adultos.',
        lang: 'pt-BR',
        theme_color: '#140e12',
        background_color: '#140e12',
        display: 'standalone',
        start_url: './',
        icons: [
          { src: 'icone-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icone-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
    }),
  ],
})
