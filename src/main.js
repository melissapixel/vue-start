import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

import App from './AppPinia.vue'
import router from './05_styles/spaceObservatory/index.js'

import './05_styles/spaceObservatory/assets/style/main.scss'

const app = createApp(App)
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

app.use(router) // <-- Подключаем роутер к приложению!
app.use(pinia)

app.mount('#app')