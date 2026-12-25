import { createRouter, createWebHistory } from 'vue-router'

import ProfileView from './profile/views/ProfileView.vue'


// 1. Сначала объявляем массив маршрутов
const routes = [
  { path: '/', name: 'home', component: ProfileView },
]

// 2. Потом создаем роутер
const router = createRouter({
  history: createWebHistory(),
  routes: routes,
})


// 3. Экспортируем его, чтобы main.js мог его забрать
export default router