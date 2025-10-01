<template>
  <div class="about">
    <h1>About Page</h1>
    <p>Count: {{ counterStore.count }}</p>
    <button @click="counterStore.increment">Increment</button>
  </div>
</template>

<script setup>
import { useCounterStore } from '../stores/counter'
const counterStore = useCounterStore()
</script>
<style scoped>
</style>