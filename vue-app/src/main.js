import { createApp } from 'vue';
import { createPinia } from 'pinia';

import App from './App.vue';
import router from './router/index.js';
import { initializeStores } from './stores/collection.js';

import './assets/scss/style.scss';

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);

async function startApp() {
    await initializeStores(pinia);
    app.mount('#app');
}

startApp();