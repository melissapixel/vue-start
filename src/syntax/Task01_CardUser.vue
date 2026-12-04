<script setup>
  const username = 'Алексей';
  const userAvatar = 'https://picsum.photos/600/400';
  const profileLink = 'https://example.com';
</script>

<template>
  <h2>{{ username }}</h2>
  <img :src="userAvatar" alt="Description of the image" width="600" height="400">
  <a :href="profileLink">Visit Example</a>
</template>

<style scoped></style>
