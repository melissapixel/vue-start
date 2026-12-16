<script setup>
  
  import { tasks } from "./data/tasks.js"
  import KanbanColumn from './components/KanbanColumn.vue'
  import FormTask from "./components/FormTask.vue";

  // const toDoTasks = computed(() => {
  //   return tasks.value.filter(task => task.status === "todo")
  // })
  // const inProcessTasks = computed(() => {
  //   return tasks.value.filter(task => task.status === "in-progress")
  // })
  // const doneTasks = computed(() => {
  //   return tasks.value.filter(task => task.status === "done")
  // })
  // const deferredTasks = computed(() => {
  //   return tasks.value.filter(task => task.status === "deferred")
  // })

  function deleteTask(id) {
    tasks.value = tasks.value.filter((task) => task.id !== id);
  }
  function editTask(id) {
    console.log("it is edit", id)
  }
  
  function addTask(taskData) {
    const task = {
      id: Date.now(),
      ...taskData,
    }
    tasks.value.push(task)
  }

</script>

<template>
  <h1>TaskFlow</h1>

  <FormTask @add-task="addTask"/>

  <div class="dashbroad">

    <KanbanColumn title="Deferred" :tasks=tasks statusType="deferred" @delete-task="deleteTask" @edit-task="editTask"></KanbanColumn>
    <KanbanColumn title="To Do" :tasks=tasks statusType="todo" @delete-task="deleteTask" @edit-task="editTask"></KanbanColumn>
    <KanbanColumn title="In Progress" :tasks=tasks statusType="in-progress" @delete-task="deleteTask" @edit-task="editTask"></KanbanColumn>
    <KanbanColumn title="Done" :tasks=tasks statusType="done" @delete-task="deleteTask" @edit-task="editTask"></KanbanColumn>

  </div>
  
</template>

<style scoped>
  .dashbroad {
    display: flex;
    justify-content: space-around;
  }
</style>