import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

import { initialTasks } from '../data/tasks'

export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref(initialTasks)

  function toggle(id) {
    const task = tasks.value.find(t => t.id === id);
    task.completed = !task.completed
  }
  
  function deleteTask(id) {
    const index = tasks.value.findIndex(task => task.id === id);
    if (index !== -1) {
      tasks.value.splice(index, 1);
    }
  }

  const activeTasksCount = computed(() => {
    return tasks.value.filter(task => !task.completed).length
  })

  const completedTasksCount = computed(() => {
    return tasks.value.filter(task => task.completed).length
  })

  return { tasks, toggle, deleteTask, activeTasksCount, completedTasksCount }
})