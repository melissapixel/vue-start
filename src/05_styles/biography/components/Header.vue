<template>
  <header>
    <h1>📋 Todo App</h1>
    <nav>
      <router-link to="#childhood">Детство</router-link>
      <router-link to="#dreams">Dreams</router-link>
      <router-link to="#family">family</router-link>
      <router-link to="#work">Work</router-link>
      <router-link to="#final">final</router-link>
    </nav>
  </header>
</template>

<script setup>

</script>

<style lang="scss" scoped>
  header {
    display: flex;
    align-items: center;
    justify-content: space-between;

    h1 {
      color: $primary;
    }

    nav {
      display: flex;
      gap: 20px;
    }
  }
</style>