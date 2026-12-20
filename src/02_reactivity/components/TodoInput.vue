<script setup>
  import { ref } from 'vue'

  const emit = defineEmits(['addTask'])

  const newTask = ref("")
</script>

<template>
  <div class="addTask">
    <input type="text" placeholder="Task.." v-model="newTask">
    <button @click="emit('addTask', newTask)">Add Task</button>
  </div>
</template>

<style scoped>
  .addTask {
    display: flex;
    gap: 10px;
  }
</style>