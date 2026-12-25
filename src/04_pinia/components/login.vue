<script setup>
  import LoginForm from './loginForm.vue';

</script>

<template>
  <LoginForm />
  <div class="links">
    <router-link :to="{ name: 'dashboard' }">dashboard</router-link>
    <router-link :to="{ name: 'profile' }">profile</router-link>
  </div>
</template>

<style scoped>
  .links {
    display: flex;
    gap: 20px;
  }
</style>