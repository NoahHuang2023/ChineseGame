import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.css' // 引入全局样式

// 创建Vue应用实例
const app = createApp(App)

// 使用路由
app.use(router)

// 挂载到#app元素
app.mount('#app')