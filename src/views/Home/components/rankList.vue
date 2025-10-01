<template>
  <section class="rank-wrapper">
    <div class="rank-header">
      <h4 class="rank-header-title">{{ title }}</h4><el-icon><InfoFilled color="#999"/></el-icon>
    </div>
  </section>
</template>

<script setup>
import {
  InfoFilled
} from '@element-plus/icons-vue'
// 接收父组件传递的 props
const props = defineProps({
  title: {
    type: String,
    default: () => ''
  }
})
const title = ref(props.title);
console.log(props, 'props')
</script>

<style lang="scss" scoped>
.rank-wrapper {
  .rank-header {
    display: flex;
    align-items: center;
    &-title {
      margin: 6px; 
    }
  }
}
</style>