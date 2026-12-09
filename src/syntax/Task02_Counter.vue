<script setup>
  import { ref } from 'vue'
  import { now } from '../utils/date.js'

  const count = ref(0);

  function increment() {
    count.value++;
  }

  function decrement() {
    count.value--;
  }

  function reset() {
    count.value = 0;
  }
</script>

<template>
  <div id="counter">
    <button type="button" @click="decrement">-</button>

    <p v-if="count >= 5">🎉 Дocтигнутo!</p>
    <p>{{ count }}</p>

    <button type="button" @click="increment">+</button>
    <button type="button" @click="reset">Reset</button>
  </div>

  <p>{{ now }}</p>
</template>

<style scoped>
  #counter {
    display: flex;
    gap: 20px;
  }
</style>