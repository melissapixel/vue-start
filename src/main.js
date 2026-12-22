import { createApp } from 'vue'
import App from './AppRouter.vue'
import router from './index.js' // <-- Импортируем наш роутер из файла выше

const app = createApp(App)

app.use(router) // <-- Подключаем роутер к приложению!

app.mount('#app')