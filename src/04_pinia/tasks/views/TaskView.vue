<script setup>
  import { useTasksStore } from '../stores/useTasksStore';
  const tasksStore = useTasksStore()

  import TaskList from '../components/TaskList.vue';
</script>

<template>
  <div class="block">
    <h2>📝 My to-do list</h2>

    <TaskList :tasks="tasksStore.tasks"/>
    
    <div class="result">
      <p>Итого: {{ tasksStore.activeTasksCount }} активных, {{ tasksStore.completedTasksCount }} завершена</p>
    </div>
  </div>
</template>

<style scoped>
  .block {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    max-width: 500px;
  }
</style>