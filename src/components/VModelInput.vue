<script setup>
  const props = defineProps(['modelValue'])
  const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <input type="text" :value="modelValue" @input="emit('update:modelValue', $event.target.value)">
</template>

<style lang="scss" scoped>

</style>