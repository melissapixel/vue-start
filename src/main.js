import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

import App from './05_styles/shop/App.vue'

import router from './05_styles/shop/index.js'

import './05_styles/shop/style/main.scss'

const app = createApp(App)
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

app.use(router) // <-- Подключаем роутер к приложению!
app.use(pinia)

app.mount('#app')