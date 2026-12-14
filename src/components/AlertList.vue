<script setup>
  import { ref } from 'vue'

  const messages = ref([
      { id: 1, type: 'success', text: 'Всё ок' },
      { id: 2, type: 'warning', text: 'Внимание!' },
      { id: 3, type: 'error', text: 'Ошибка' }
    ])
</script>

<template>
  <div v-for="message in messages" :key="message.id">
    <slot :message="message" :index="message.id"></slot>
  </div>
</template>

<style scoped>

</style>