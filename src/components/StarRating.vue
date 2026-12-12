<script setup>
  const emit = defineEmits(['rate'])
</script>

<template>
  <div class="rateBLock">
    <button @click="emit('rate', 1)">★</button>
    <button @click="emit('rate', 2)">★</button>
    <button @click="emit('rate', 3)">★</button>
    <button @click="emit('rate', 4)">★</button>
    <button @click="emit('rate', 5)">★</button>
  </div>
</template>

<style scoped>
  .rateBLock {
    display: flex;
    gap: 10px;
  }
</style>