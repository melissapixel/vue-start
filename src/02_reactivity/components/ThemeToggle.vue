<script setup>
  const theme = defineModel('theme')
</script>

<template>
  <button @click="theme = theme === 'light' ? 'dark' : 'light'">{{ theme }}</button>
</template>

<style lang="scss" scoped>

</style>