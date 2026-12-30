import { createRouter, createWebHistory } from 'vue-router'


import Home from './views/HomePage.vue'
import Catalog from './views/CatalogPage.vue'


// 1. Сначала объявляем массив маршрутов
const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/catalog', name: 'catalog', component: Catalog },
]

// 2. Потом создаем роутер
const router = createRouter({
  history: createWebHistory(),
  routes: routes,
})


// 3. Экспортируем его, чтобы main.js мог его забрать
export default router