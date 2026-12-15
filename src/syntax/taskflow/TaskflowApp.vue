<script setup>
  import { computed } from 'vue'
  import { tasks } from "./data/tasks.js"
  import KanbanColumn from './components/KanbanColumn.vue'

  const toDoTasks = computed(() => {
    return tasks.value.filter(task => task.status === "todo")
  })
  const inProcessTasks = computed(() => {
    return tasks.value.filter(task => task.status === "in-progress")
  })
  const doneTasks = computed(() => {
    return tasks.value.filter(task => task.status === "done")
  })
  const deferredTasks = computed(() => {
    return tasks.value.filter(task => task.status === "deferred")
  })
</script>

<template>
  <h1>TaskFlow</h1>

  <div class="dashbroad">

    <KanbanColumn title="Deferred" :tasks=deferredTasks></KanbanColumn>
    <KanbanColumn title="To Do" :tasks=toDoTasks></KanbanColumn>
    <KanbanColumn title="In Progress" :tasks=inProcessTasks></KanbanColumn>
    <KanbanColumn title="Done" :tasks=doneTasks></KanbanColumn>

  </div>
  
</template>

<style scoped>
  .dashbroad {
    display: flex;
    justify-content: space-around;
  }
</style>