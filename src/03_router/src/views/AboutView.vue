<script setup>
  import ContactBlock from '../components/ContactBlock.vue';
  import FeaturesList from '../components/FeaturesList.vue';
</script>

<template>
  <p>About us</p>

  <ContactBlock />
  <FeaturesList />

  <router-link :to="{ name: 'home' }">Main page</router-link>
</template>

<style scoped>
  .router-link-active, .router-link-exact-active {
    color: rgb(171, 82, 255);
  }
</style>