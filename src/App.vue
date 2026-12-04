<script setup>
  import Task1 from './syntax/Task01_CardUser.vue'
  import Task2 from './syntax/Task02_Counter.vue'
</script>

<template>
  <main>
    <h1>My Vue learning assignments.</h1>
    
    <section>
      <h2>Задание 1: Карточка пользователя</h2>
      <Task1 />
    </section>

    <section>
      <h2>Задание 2: Cчётчик c секpeтным cообщением</h2>
      <Task2 />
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