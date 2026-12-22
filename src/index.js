import { createRouter, createWebHistory } from 'vue-router'

import AboutView from './03_router/src/views/AboutView.vue'
import HomeView from './03_router/src/views/HomeView.vue'
import ProductView from './03_router/src/views/ProductView.vue'


// 1. Сначала объявляем массив маршрутов
const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/about', name: 'about', component: AboutView },
  { path: '/shop/:category?/:id?', component: ProductView },
]

// 2. Потом создаем роутер
const router = createRouter({
  history: createWebHistory(),
  routes: routes,
})

// 3. Экспортируем его, чтобы main.js мог его забрать
export default router