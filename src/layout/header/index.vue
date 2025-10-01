<template>
    <section class="header-wrapper">
        <div class="header-tips">
            <p>收费标准</p>
            <p>关于我们</p>
        </div>
        <div class="header-btns">
            <el-button @click="toggleDark">{{ flag ? '白天模式' : '黑夜模式'}}</el-button>
        </div>
    </section>
</template>

<script setup>
import { ref } from 'vue'
import { useDark, useToggle } from '@vueuse/core'
const flag = ref(false)
const isDark = useDark()
const toggleDark = () => {
    flag.value = !flag.value
    isDark.value = flag.value
    useToggle(isDark)
}
</script>

<style lang="scss" scoped>
.header-wrapper {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 10px 0px 20px;
    .header-tips {
        font-size: 14px;
        display: flex;
        align-items: center;
        > p {
            margin-right: 10px;
            cursor: pointer;
            &:hover {
                color: #5d91ff;
                text-decoration: underline;
            }
            &:last-child {
                margin-right: 0px;
            }
        }
    }
}
</style>