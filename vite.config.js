import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    AutoImport({
      imports: ['vue', 'vue-router', 'pinia'], // <-- ВАЖНО: явно указываем, что импортировать
      resolvers: [ElementPlusResolver()],
      dts: 'auto-imports.d.ts', // <-- Генерируем файл типов
    }),
    Components({
      resolvers: [ElementPlusResolver()],
      dts: 'components.d.ts', // <-- Генерируем файл типов
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @use "@/05_styles/biography/styles/variables" as *;
        `
      }
    }
  },
  // 👇 ДОБАВЛЯЕМ ЭТОТ БЛОК ДЛЯ DOCKER 👇
  server: {
    host: true, // Разрешаем принимать запросы извне контейнера
    port: 5173, // Явно указываем порт
    allowedHosts: ['.ngrok-free.dev'],
    watch: {
      usePolling: true, // Гарантируем, что Hot Reload будет работать через Docker volumes
    }
  }
})
