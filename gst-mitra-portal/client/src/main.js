import 'element-plus/dist/index.css';
import './styles.css';
import { createApp } from 'vue';
import ElementPlus from 'element-plus';
import * as ElementPlusIconsVue from '@element-plus/icons-vue';
import App from './App.vue';
import i18n from './i18n/index.js';
import router from './router/index.js';
import { pinia } from './store/index.js';

const app = createApp(App);

Object.entries(ElementPlusIconsVue).forEach(([name, component]) => {
  app.component(name, component);
});

app.use(pinia);
app.use(router);
app.use(i18n);
app.use(ElementPlus);
app.mount('#app');

if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register('/service-worker.js');
    } catch (error) {
      console.warn('Service worker registration failed', error);
    }
  });
}
