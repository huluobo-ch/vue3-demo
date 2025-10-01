import { defineStore } from 'pinia'

// 定义并导出一个存储
export const useCounterStore = defineStore('counter', {
  // 状态
  state: () => ({
    count: sessionStorage.getItem('counterStoreCount') || 0,
    message: 'Welcome to the Home Page'
  }),
  
  // 方法（相当于 Vuex 的 mutations 和 actions）
  actions: {
    increment() {
      this.count++
      sessionStorage.setItem('counterStoreCount', this.count)
      console.log(this.count, 'this.count')
    },
    reset() {
        // 关键：追踪谁调用了重置方法
      console.trace('count 被重置') // 打印调用栈，找到重置来源
      this.count = 0
    }
  },
  
  // 计算属性（相当于 Vuex 的 getters）
  getters: {
    doubleCount: (state) => state.count * 2
  },
  
}, 
{
    persist: true 
})

