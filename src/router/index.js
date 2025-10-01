import { createRouter, createWebHistory } from 'vue-router'
import layout from '../layout/index.vue'
import Home from '@/views/Home/index.vue'
import About from '@/views/About.vue'
import { useCounterStore } from '../stores/counter'

// 路由规则
const routes = [
    {
        path: '/',
        component: layout,
        children: [
            {
                path: '/',
                name: 'Home',
                component: Home
            },
            {
                path: '/about',
                name: 'About',
                component: About
            }
        ]
    }
  
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})
  
// 可选：添加路由守卫日志，观察路由切换过程
router.beforeEach((to, from) => {
    console.log('路由从', from.path, '切换到', to.path, 'counterStore.count',useCounterStore().count)
})

export default router
