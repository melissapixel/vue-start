import { createRouter, createWebHistory } from 'vue-router'


import MainLayout from './layouts/MainLayout.vue'
import DashboardView from './views/DashboardView.vue'
import SettingsView from './views/SettingsView.vue'
import OrdersView from './views/OrdersView.vue'
import LoginView from './views/LoginView.vue'


import { useAuthStore } from './stores/useAuthStore.js'


// 1. Сначала объявляем массив маршрутов
const routes = [
  { 
    path: '/', 
    component: MainLayout, 
    meta: { requiresAuth: true },
    children: [
      { path: '', redirect: '/dashboard' },  // при заходе на '/' → редирект
      { path: 'dashboard', name: 'dashboard', component: DashboardView },
      { path: 'setting', name: 'setting', component: SettingsView },
      { path: 'orders', name: 'orders', component: OrdersView },
    ] 
  },
  { path: '/login', name: 'login', component: LoginView },
]

// 2. Потом создаем роутер
const router = createRouter({
  history: createWebHistory(),
  routes: routes,
})

router.beforeEach((to, from) => {
  const authStore = useAuthStore()
  
  // Если роут требует авторизацию И юзер не залогинен
  if (to.meta.requiresAuth && !authStore.isAuth) {
    // Редиректим на логин
    return { path: '/login', query: { redirect: to.fullPath } }
  }
  
  // Если юзер залогинен и пытается зайти на /login
  if (to.path === '/login' && authStore.isAuth) {
    return { path: '/dashboard' }
  }
})


// 3. Экспортируем его, чтобы main.js мог его забрать
export default router