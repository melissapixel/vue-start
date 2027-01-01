<script setup>
  import Header from '../components/Header.vue';
  import Sidebar from '../components/Sidebar.vue';
</script>

<template>
  <Header />
  <main class="container">
    <Sidebar />
    <div class="content">
      <Transition name="slide-fade-left">
        <router-view />
      </Transition>
    </div>
  </main>
</template>

<style lang="scss" scoped>
  main {
    display: flex; 
    flex-direction: row; 
    height: calc(100vh - 100px);

    .content {
      width: 100%;
    }
  }
</style>