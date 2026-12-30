<script setup>
  import Header from '../components/Header.vue';
</script>

<template>
  <Header />
  <main>
    <p>Добро пожаловать в космос! 🌌</p>
    <p>Исследуй планеты нашей галактики</p>
    <RouterLink :to="{ name: 'catalog' }">[Перейти в каталог →]</RouterLink>
  </main>
</template>

<style lang="scss" scoped>
  main {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-around;
    min-height: 100vh;
  }
</style>