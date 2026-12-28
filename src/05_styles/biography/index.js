import { createRouter, createWebHistory } from 'vue-router'


import HomeView from './views/HomeView.vue'

// 1. Сначала объявляем массив маршрутов
const routes = [
  { path: '/', name: 'home', component: HomeView },
]

// 2. Потом создаем роутер
const router = createRouter({
  history: createWebHistory(),
  routes: routes,

  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,        // элемент, к которому скроллим
        behavior: 'smooth'  // плавная прокрутка
      }
    }
    return { top: 0 }
  }

})


// 3. Экспортируем его, чтобы main.js мог его забрать
export default router