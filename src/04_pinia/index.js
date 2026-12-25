import { createRouter, createWebHistory } from 'vue-router'

import CatalogView from './views/Catalog.vue'
import CartView from './views/Cart.vue'

// import AboutView from './03_router/src/views/AboutView.vue'
// import HomeView from './03_router/src/views/HomeView.vue'
// import ProductView from './03_router/src/views/ProductView.vue'


// 1. Сначала объявляем массив маршрутов
const routes = [
  { path: '/catalog', name: 'home', component: CatalogView },
  { path: '/cart', name: 'cart', component: CartView },
]

// 2. Потом создаем роутер
const router = createRouter({
  history: createWebHistory(),
  routes: routes,
})

// 3. Экспортируем его, чтобы main.js мог его забрать
export default router