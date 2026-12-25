<script setup>
  import { useAuthStore } from '../stores/useAuthStore';
  const authStore = useAuthStore()
</script>

<template>
  <form action="" @submit.prevent="authStore.addUser">
    <div class="group">
      <input type="text" v-model="authStore.user.name" placeholder="Name">
      <input type="text" v-model="authStore.user.email" placeholder="Email">
    </div>

    <button type="submit" @click="authStore.addUser">Submit</button>
  </form>
</template>

<style scoped>
  form, .group {
    display: flex;
    flex-direction: column;
    max-width: 200px;
  }
  form {
    gap: 10px;
  }
  .group {
    gap: 5px;
  }
</style>