<script setup>
  import { ref, computed } from 'vue'

  import TaskCard from './TaskCard.vue';

  const props = defineProps(['title', 'tasks', 'statusType'])

  const filterTasks = computed(() => {
    return props.tasks.filter(task => task.status === props.statusType)
  })
  const count = computed(() => filterTasks.value.length)
</script>

<template>
  <div class="column">
    <h2 class="column_title">{{ title }} <span>{{ count }}</span></h2>
      <ul class="column_list">
        <TaskCard v-for="task in filterTasks" :key="task.id" :task="task" @delete-task="(id) => $emit('delete-task', id)" @edit-task="(id) => $emit('edit-task', id)"/>
      </ul>
  </div>
</template>

<style scoped>
  .column {
    display: flex;
    flex-direction: column;
    align-items: center;

    .column_title {
      padding: 10px;
      display: flex;
      align-items: center;
      gap: 5px;
      span {
        font-size: 15px;
      }
    }

    .column_list {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
  }
</style>