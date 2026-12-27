<script setup>
  import { ref } from 'vue'

  import BaseInput from '../components/ui/BaseInput.vue';

  import { useRouter } from 'vue-router'
  const router = useRouter()
  
  import { useAuthStore } from '../stores/useAuthStore.js';
  const authStore = useAuthStore()

  const email = ref("")
  const password = ref("")


  function handleLogin() {
    authStore.login(email.value, password.value)
    if (authStore.isAuth) {
      router.push('/dashboard')
    }
  }
 </script>

<template>
  <form action="" @submit.prevent="handleLogin">
    <h3>🏪 AdminPanel </h3>
    <span>Вход в систему </span>

    <BaseInput v-model="email" type="email" placeholder="email"/>
    <BaseInput v-model="password" type="password" placeholder="password"/>

    <button>Enter</button>
  </form>
</template>


<style lang="scss" scoped>

</style>