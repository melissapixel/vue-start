<script setup>
  import { computed } from 'vue'
  import { tasks } from "./data/tasks.js"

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

    <div class="toDo content">
      <h2>To Do</h2>
      <ul>
        <li v-for="task in toDoTasks" :key="task.id">
          <p>{{ task.title }}</p>
        </li>
      </ul>
    </div>

    <div class="inProcess content">
      <h2>In Progress</h2>
      <ul>
        <li v-for="task in inProcessTasks" :key="task.id">
          <p>{{ task.title }}</p>
        </li>
      </ul>
    </div>

    <div class="done content">
      <h2>Done</h2>
      <ul>
        <li v-for="task in doneTasks" :key="task.id">
          <p>{{ task.title }}</p>
        </li>
      </ul>
    </div>

    <div class="deferred content">
      <h2>Deferred</h2>
      <ul>
        <li v-for="task in deferredTasks" :key="task.id">
          <p>{{ task.title }}</p>
        </li>
      </ul>
    </div>

  </div>
  
</template>

<style scoped>
  .dashbroad {
    display: flex;
    justify-content: space-around;
  }
</style>