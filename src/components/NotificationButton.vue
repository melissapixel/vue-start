<script setup>
  const emit = defineEmits(['show-notification'])                           // ребенок умеет отправлять событие
</script>

<template>
  <button @click="emit('show-notification')">Show Notification</button>     <!-- происходит "звонок" -->
</template>