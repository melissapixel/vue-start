<script setup>
  const props = defineProps(['task'])
  const emit = defineEmits(['deleteTask', 'changeStatusTask'])
</script>

<template>
  <li class="task">
    <input type="checkbox" :checked="task.done" @change="emit('changeStatusTask', task.id, task.done)">
    <p class="task__text" :class="{ done: task.done }">{{ task.text }}</p>
    <button @click="emit('deleteTask', task.id)">🗑</button>
  </li>
</template>

<style scoped>
  .task {
    display: flex;
    justify-content: space-between;
    .done {
      text-decoration: line-through;
    }
  }

</style>