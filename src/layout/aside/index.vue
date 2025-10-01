<template>
  <section class="aside-wrapper">
    <div class="tac icon-wrapper">
      <div>
        <el-icon 
        v-if="!isCollapse"
        class="collapse-icon"
        @click="isCollapse = true"
        >
          <Fold />
        </el-icon>
        <el-icon
        v-if="isCollapse"
        class="collapse-icon"
        @click="isCollapse = false"
        >
          <Expand />
        </el-icon>
      </div>
      <img v-if="!isCollapse" src="@/assets/logo.svg"/>
    </div>
    <el-menu
      default-active="2"
      :collapse="isCollapse"
      @open="handleOpen"
      @close="handleClose"
    >
      <el-menu-item index="5" @click="$router.push('/')">
        <el-icon>
          <Document />
        </el-icon>
        <template #title v-if="!isCollapse" >Home</template>
      </el-menu-item>
      <el-menu-item index="2" @click="$router.push('/about')">
        <el-icon><icon-menu /></el-icon>
        <template #title>About</template>
      </el-menu-item>
    </el-menu>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import {
  Document,
  Expand,
  Fold,
  Menu as IconMenu,
  Location,
  Setting,
} from '@element-plus/icons-vue'

const isCollapse = ref(true)
const handleOpen = (key, keyPath) => {
  console.log(key, keyPath)
}
const handleClose = (key, keyPath) => {
  console.log(key, keyPath)
}
</script>

<style lang="scss" scoped>
.aside-wrapper {
  max-width: 210px;
}
.icon-wrapper {
  display: flex;
  align-items: center;
  height: 56px;
  line-height: 56px;
  padding: 0 24px;
  .collapse-icon {
    cursor: pointer;
    font-size: 16px;
  }
  > img {
    margin-left: 10px;
    width: 130px;
    height: 34px;
  }
}
.el-menu {
  border-right: none;
}
</style>
