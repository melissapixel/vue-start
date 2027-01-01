import { createRouter, createWebHistory } from 'vue-router'

import DashboardLayout from './views/DashboardLayout.vue'
import OverviewPage from './views/OverviewPage.vue'
import AnalyticsPage from './views/AnalyticsPage.vue'
import ReportsPage from './views/ReportsPage.vue'

// 1. Сначала объявляем массив маршрутов
const routes = [
  {
    path: '/dashboard',
    name: 'dashboard',
    component: DashboardLayout,
    children: [
      {
        path: '',
        name: 'dashboard-home',
        component: OverviewPage,
      },
      {
        path: 'analitic',
        name: 'dashboard-analitic',
        component: AnalyticsPage,
      },
      {
        path: 'report',
        name: 'dashboard-report',
        component: ReportsPage,
      },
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