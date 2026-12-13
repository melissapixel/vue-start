<script setup>
  const props = defineProps(['title'])
  const emit = defineEmits(['update:title'])
</script>

<template>
  <input type="text" :value="title" @input="emit('update:title', $event.target.value)">
</template>

<style scoped>

</style>