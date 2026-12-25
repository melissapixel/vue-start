<script setup>
  const props = defineProps(['label', 'variant'])
  const emit = defineEmits(['click'])
</script>

<template>
  <button :class="['btn', `btn--${variant}`]" @click="emit('click')"><span>{{ label }}</span></button>
</template>

<style scoped>
  .btn {
    border-radius: 10px;
    padding: 5px 20px;
  }
  .btn--primary {
    background: rgb(171, 251, 171);
  }
</style>