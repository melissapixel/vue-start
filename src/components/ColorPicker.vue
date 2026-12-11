<script setup>
  const emit = defineEmits(['color-selected'])
</script>

<template>
  <button @click="emit('color-selected', 'red')">Click</button>
  <button @click="emit('color-selected', 'green')">Click</button>
  <button @click="emit('color-selected', 'blue')">Click</button>
</template>