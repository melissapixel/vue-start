<script setup>
  const props = defineProps(['currentOption', 'options'])
  const emit = defineEmits(['update:currentOption'])

</script>

<template>
  <div v-for="option in options"">
    <button @click="emit('update:currentOption', option)">{{ option }}</button>
  </div>
</template>

<style lang="scss" scoped>

</style>