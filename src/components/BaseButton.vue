<script setup>

</script>

<template>
  <button class="btn">
    <slot>fallback</slot>
  </button>
</template>

<style scoped>
  .btn {
    border: none;
    padding: 10px 20px;
  }
</style>