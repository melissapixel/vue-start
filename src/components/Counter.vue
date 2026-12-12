<script setup>
  const emit = defineEmits(['increment', 'descrement'])
  const props = defineProps(['count'])
</script>

<template>
  <div class="counter">
    <button @click="emit('increment')">+</button>
    <p>{{ count }}</p>
    <button @click="emit('descrement')">-</button>
  </div>
</template>

<style scoped>
  .counter {
    display: flex;
    gap: 10px;
  }
</style>