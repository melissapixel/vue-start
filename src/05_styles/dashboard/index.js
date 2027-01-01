import { createRouter, createWebHistory } from 'vue-router'

import DashboardLayout from './views/DashboardLayout.vue'
import OverviewPage from './views/OverviewPage.vue'



// 1. Сначала объявляем массив маршрутов
const routes = [
  {
    path: '/dashboard',
    name: 'dashboard',
    component: DashboardLayout,
    children: [
      {
        // Renders at /dashboard
        path: '',
        name: 'dashboard-home',
        component: OverviewPage,
      },
      // {
        // Renders at /dashboard/profile
      //   path: 'profile',
      //   name: 'dashboard-profile',
      //   component: DashboardProfile,
      // },
    ],
  },
]
// 2. Потом создаем роутер
const router = createRouter({
  history: createWebHistory(),
  routes: routes,
})


// 3. Экспортируем его, чтобы main.js мог его забрать
export default router