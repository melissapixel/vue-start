<script setup>
  const props = defineProps(['bgColor', 'label'])
</script>


<template>
  <span>{{ label }}</span>
</template>

<style scoped>
  span {
    background: v-bind(bgColor);
    padding: 2px;

    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    border-radius: 50%;
  }
</style>