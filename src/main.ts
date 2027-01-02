import { createApp } from 'vue';
import { createPinia } from 'pinia';

import piniaPluginPersistedstate from 'pinia-plugin-persistedstate';

import App from './06_typescript/app.vue';
import router from './06_typescript/index';

// Optional: import styles if needed
// import './05_styles/shop/style/main.scss';

// Create Vue app
const app = createApp(App);

// Create Pinia instance
const pinia = createPinia();

// Use persisted state plugin
pinia.use(piniaPluginPersistedstate);

// Register router and pinia
app.use(router);
app.use(pinia);

// Mount app
app.mount('#app');
