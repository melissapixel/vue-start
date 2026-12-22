<script setup>

</script>

<template>
  <p>Main page</p>

  <nav>
    <router-link to="/">Главная</router-link> |
    <router-link to="/about">О нас</router-link>
  </nav>

  <router-link to="/about">About us</router-link>
</template>

<style scoped>
  .router-link-active, .router-link-exact-active {
    color: rgb(171, 82, 255);
    font-weight: 900;
  }
</style>