<script setup>
  const props = defineProps(['title', 'name', 'arrayOfValues'])
  const model = defineModel()
</script>

<template>
  <div class="group-row">
    <label :for=name>{{ title }}:</label>
    <select id="language" :name=name v-model="model">
      <option v-for="value in arrayOfValues" :key="value.code" :value="value.code">{{ value.name }}</option>
    </select>
  </div>
</template>

<style scoped>
  .group-row {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
</style>