/**
 * main.js
 * Vue 애플리케이션의 진입점
 * Vue 앱을 생성하고 라우터를 등록한 후 DOM에 마운트
 */

import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

// Vue 앱 생성
const app = createApp(App);

// 라우터 등록
app.use(router);

// DOM에 마운트
app.mount('#app');
