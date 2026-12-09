<script setup>
  import { now } from '../utils/date.js'
  import { count, increment, decrement, reset } from "../hooks/counter.js"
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