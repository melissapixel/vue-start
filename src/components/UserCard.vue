<script setup>
  const props = defineProps(['name', 'age'])
  const emit = defineEmits(['update:name', 'update:age'])
</script>

<template>
  <input type="text" :value="name" placeholder="Name" @input="emit('update:name', $event.target.value)">
  <input type="text" :value="age" placeholder="Age" @input="emit('update:age', $event.target.value)">
</template>

<style lang="scss" scoped>

</style>