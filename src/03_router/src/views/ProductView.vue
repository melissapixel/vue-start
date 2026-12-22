<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>

  <div v-if="route.params.category && route.params.id">
    <p>Вы выбарли товар категории: {{ route.params.category }}</p>
    <p>Вы выбарли товар with id: {{ route.params.id }}</p>
  </div>
  <div v-else>No data</div>

</template>

<style scoped>

</style>