<script setup>
  import { useTasksStore } from '../stores/useTasksStore';
  const tasksStore = useTasksStore();

  import TaskActions from './TaskActions.vue';

  const props = defineProps(['task'])
</script>

<template>
  <li class="task">
    <input type="checkbox" :checked="task.completed" @change="tasksStore.toggle(task.id)"/>
    <span class="task__text">{{ task.title }}</span>
    <TaskActions :task="task"/>
  </li>
</template>

<style scoped>
  .task {
    display: flex;
    justify-content: space-between;
  }
</style>