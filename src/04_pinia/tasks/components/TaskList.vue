<script setup>
  import TaskItem from './TaskItem.vue';

  const props = defineProps(['tasks'])

</script>

<template>
  <ul>
    <TaskItem v-for="task in tasks" :task="task" :key="task.id"/>
  </ul>
</template>

<style scoped>
  ul {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
</style>