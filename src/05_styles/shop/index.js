import { createRouter, createWebHistory } from 'vue-router'


import ShopView from './views/ShopView.vue'
import ItemDetailView from './views/ItemDetailView.vue'


// 1. Сначала объявляем массив маршрутов
const routes = [
  { path: '/shop', name: 'shop', component: ShopView },
  { path: '/item/:id', name: 'item-detail', component: ItemDetailView, props: true },
]

// 2. Потом создаем роутер
const router = createRouter({
  history: createWebHistory(),
  routes: routes,
})


// 3. Экспортируем его, чтобы main.js мог его забрать
export default router