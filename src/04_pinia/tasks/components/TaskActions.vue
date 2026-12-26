<script setup>
  import { useTasksStore } from '../stores/useTasksStore';
  const tasksStore = useTasksStore();

  const props = defineProps(['task'])
</script>

<template>
  <button @click="tasksStore.deleteTask(task.id)">Delete</button>
</template>

<style scoped>

</style>