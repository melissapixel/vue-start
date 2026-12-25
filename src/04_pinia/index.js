import { createRouter, createWebHistory } from 'vue-router'

import { useAuthStore } from './stores/useAuthStore.js'

import CatalogView from './views/Catalog.vue'
import CartView from './views/Cart.vue'
import Login from './components/login.vue'
import DashbroadView from './views/Dashbroad.vue'
import Profile from './views/Profile.vue'


// 1. Сначала объявляем массив маршрутов
const routes = [
  { path: '/catalog', name: 'home', component: CatalogView },
  { path: '/cart', name: 'cart', component: CartView },

  { path: '/login', name: 'login', component: Login },
  { path: '/dashboard', name: 'dashboard', component: DashbroadView, meta: { requiresAuth: true } },
  { path: '/profile', name: 'profile', component: Profile, meta: { requiresAuth: true } },
]

// 2. Потом создаем роутер
const router = createRouter({
  history: createWebHistory(),
  routes: routes,
})


router.beforeEach((to) => {
  const authStore = useAuthStore()
  if (to.meta.requiresAuth && !authStore.isAuth) {
    return { name: 'login' }
  }
})

// 3. Экспортируем его, чтобы main.js мог его забрать
export default router