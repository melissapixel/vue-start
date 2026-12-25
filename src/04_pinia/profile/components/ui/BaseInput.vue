<script setup>
  const model = defineModel()
  const props = defineProps(['type', 'placeholder'])
</script>

<template>
  <input :type="type" :placeholder="placeholder" v-model="model" />
</template>
