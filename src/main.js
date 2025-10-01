import { createApp } from 'vue'
import './styles/index.css'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import { createPinia } from 'pinia'
// 创建 Pinia 实例
const pinia = createPinia()

// 创建应用实例
const app = createApp(App)

// 使用路由和状态管理
app.use(pinia)
app.use(ElementPlus)
app.use(router)

// 挂载应用
app.mount('#app')
