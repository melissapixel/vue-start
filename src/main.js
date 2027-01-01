import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

import App from './05_styles/dashboard/App.vue'

import router from './05_styles/dashboard/index.js'

import './05_styles/dashboard/assets/style/main.scss'

const app = createApp(App)
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

app.use(router) // <-- Подключаем роутер к приложению!
app.use(pinia)

app.mount('#app')