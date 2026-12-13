<script setup>
  const props = defineProps(['text'])
  const emit = defineEmits(['textChanged'])
</script>

<template>
  <input type="text" :value="text" @input="emit('textChanged', $event.target.value)">
</template>

<style scoped>

</style>