import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './AppPinia.vue'
import router from './04_pinia/dashboard/index.js'

const app = createApp(App)
const pinia = createPinia()

app.use(router) // <-- Подключаем роутер к приложению!
app.use(pinia)

app.mount('#app')