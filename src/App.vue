<script setup>
  import Task1 from './syntax/Task01_CardUser.vue'
</script>

<template>
  <main>
    <h1>My Vue learning assignments.</h1>
    
    <section>
      <h2>Задание 1: Карточка пользователя</h2>
      <Task1 />
    </section>

  </main>
</template>


<style>
  main {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
</style>