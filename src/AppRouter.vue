<script setup>
  import Header from './03_router/src/components/Header.vue';
  import Footer from './03_router/src/components/Footer.vue';
</script>

<template>
  <Header />

  <router-view></router-view>
  
  <Footer />
</template>

<style scoped>

</style>