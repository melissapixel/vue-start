<script setup>
  const props = defineProps(['type', 'placeholder'])
  const model = defineModel()
</script>

<template>
  <div class="group-row">
    <label for=placeholder>Ur {{ placeholder }}</label>
    <input :type=type name=placeholder v-model="model" :placeholder=placeholder>
  </div>
</template>

<style scoped>
  .group-row {
    display: flex;
    align-items: center;
    gap: 20px;
  }
</style>