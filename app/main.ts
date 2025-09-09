

import { createPinia } from 'pinia'
import { createApp } from 'vue'

import App from './app.vue'
import router from './router'

import '@/themes/base.scss'

createApp(App).use(router).use(createPinia()).mount('#app')
