<script setup>
  import Task1 from './syntax/Task01_CardUser.vue'
  import Task2 from './syntax/Task02_Counter.vue'
  import Task3 from './syntax/Task03_MiniListProducts.vue'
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

    <section>
      <h2>Задание 3: Мини-список покупок</h2>
      <Task3 />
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