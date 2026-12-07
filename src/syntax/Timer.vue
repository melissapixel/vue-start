<script setup>
  import { ref, onMounted, onUnmounted } from 'vue'

  const count = ref(0)
  let timerId = null

  onMounted(() => {
    timerId = setInterval(() => {
      count.value++;
    }, 1000);
  })

  onUnmounted(() => {
    clearInterval(timerId);
  })
</script>


<template>
  <p>Секунд прошло: {{ count }}</p>
</template>