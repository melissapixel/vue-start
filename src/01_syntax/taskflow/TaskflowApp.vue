<script setup>
  import { ref } from 'vue'

  import { tasks } from "./data/tasks.js"
  import KanbanColumn from './components/KanbanColumn.vue'
  import FormTask from "./components/FormTask.vue";
  import BaseModal from "./components/BaseModal.vue";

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

  const isModalOpen = ref(false)
  let currentTask = ref({})

  function deleteTask(id) {
    tasks.value = tasks.value.filter((task) => task.id !== id);
  }
  function editTask(id) {
    currentTask = tasks.value.find((task) => task.id === id)
    isModalOpen.value = true
  }

  function addTask(taskData) {
    const task = {
      id: Date.now(),
      ...taskData,
    }
    tasks.value.push(task)
  }

  function updateTask(taskData) {
    const index = tasks.value.findIndex(task => task.id === taskData.id);
    if (index !== -1) {
      tasks.value[index] = taskData;
    }
    isModalOpen.value = false
  }

</script>

<template>
  <h1>TaskFlow</h1>

  <FormTask mode="create" :taskObj=currentTask @add-task="addTask"/>

  <BaseModal v-model="isModalOpen" v-if="isModalOpen">
    <template #header>
      <h4>Edit this Task</h4>
      <span @click="isModalOpen = false">X</span>
    </template>
    <template #default>
      <FormTask mode="edit" :taskObj=currentTask @edit-task="updateTask"/>
    </template>
  </BaseModal>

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