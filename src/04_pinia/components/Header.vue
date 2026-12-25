<script setup>
  const props = defineProps(['totalItems'])
</script>

<template>
  <header>
    <h1>It is Header</h1>
    <p>Total cart: {{ totalItems }}</p>
  </header>
</template>

<style scoped>
  header {
    display: flex;
    justify-content: space-between;
  }
</style>