import { ref, computed } from 'vue';
import { initialTasks } from "../../data/tasks"

export function useTodos() {
  const tasks = ref(initialTasks)

  const completedCount = computed(() => {
    return tasks.value.filter(task => task.done).length
  })

  const activeCount = computed(() => {
    return tasks.value.filter(task => !task.done).length
  })

  function addTask(newTask) {
    tasks.value.push({
      id: Date.now(),
      text: newTask,
      done: false
    })
  }

  function deleteTask(idTask) {
    const index = tasks.value.findIndex(task => task.id === idTask);
    if (index !== -1) {
      tasks.value.splice(index, 1);
    }
  }

  function changeStatusTask(idTask, status) {
    const task = tasks.value.find(task => task.id === idTask);
    if (task) {
      task.done = !status;
    }
  }

  return { tasks, completedCount, activeCount, addTask, deleteTask, changeStatusTask }
}