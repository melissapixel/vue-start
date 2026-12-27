<script setup>
  const props = defineProps(['title', 'name', 'arrayOfValues'])
  const model = defineModel()
</script>


<template>
  <div class="group-row">
  <span>{{ title }}</span>
  <div v-for="item in arrayOfValues" :key="item.label">
    <label>
        <input 
          type="radio" 
          :value="item.value" 
          :name="name"
          v-model="model" 
        >
        {{ item.label }}
    </label>
  </div>

  </div>
</template>

<style scoped>
  .group-row {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
</style>