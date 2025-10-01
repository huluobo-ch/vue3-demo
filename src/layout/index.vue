<template>
  <section id="root">
    <asideVue class="aside-vue"></asideVue>
    <div class="main-wrapper">
      <headerVue class="header-vue"></headerVue>
      <router-view class="router-view-wrapper"></router-view>
    </div>
  </section>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import headerVue from './header/index.vue'
import asideVue from './aside/index.vue'
// 打印生命周期日志，观察路由切换时是否触发
onMounted(() =>{
  console.log('Layout 组件被挂载') // 路由切换时如果重复打印，说明组件被重建
})

onUnmounted(() =>{
  console.log('Layout 组件被销毁') // 路由切换时如果触发，说明组件被销毁
})
</script>



<style lang="scss" scoped>
#root {
  width: 100%;
  height: 100%;
  display: flex;
  overflow: hidden;
  .aside-vue {
    flex-shrink: 0;
    height: 100%;
  }
  .main-wrapper {
    flex: 1;
    height: 100%;
    overflow: hidden;
  }
  .header-vue {
    height: 56px;
    line-height: 56px;
  }
  .router-view-wrapper {
    background: rgb(243 247 251);
    border-radius: 20px 0 0 0 ;
    height: 100%;
    overflow: auto;
    padding: 16px;
  }
}
</style>
