import { createRouter, createWebHistory } from 'vue-router'


import SettingsView from './views/SettingsView.vue'

// 1. Сначала объявляем массив маршрутов
const routes = [
  { path: '/settings', name: 'settings', component: SettingsView },
]

// 2. Потом создаем роутер
const router = createRouter({
  history: createWebHistory(),
  routes: routes,
})


// 3. Экспортируем его, чтобы main.js мог его забрать
export default router