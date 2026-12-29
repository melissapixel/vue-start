<script setup>
  import Header from '../components/Header.vue';
  import NewsList from '../components/NewsList.vue';
  import { initNews } from '../data/InitNews';

  NewsList
</script>

<template>
  <Header />
  <main>
    <NewsList :news="initNews"/>
  </main>
</template>


<style scoped>

</style>