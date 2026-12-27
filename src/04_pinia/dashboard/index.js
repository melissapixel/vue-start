import { createRouter, createWebHistory } from 'vue-router'


import MainLayout from './layouts/MainLayout.vue'
import DashboardView from './views/DashboardView.vue'
import SettingsView from './views/SettingsView.vue'
import OrdersView from './views/OrdersView.vue'


// 1. Сначала объявляем массив маршрутов
const routes = [
  { 
    path: '/', 
    component: MainLayout, 
    children: [
      { path: '', redirect: '/dashboard' },  // при заходе на '/' → редирект
      { path: 'dashboard', name: 'dashboard', component: DashboardView },
      { path: 'setting', name: 'setting', component: SettingsView },
      { path: 'orders', name: 'orders', component: OrdersView },
    ] 
  }
]

// 2. Потом создаем роутер
const router = createRouter({
  history: createWebHistory(),
  routes: routes,
})


// 3. Экспортируем его, чтобы main.js мог его забрать
export default router