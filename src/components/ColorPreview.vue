<script setup>
  const props = defineProps(['color'])
</script>

<template>
  <div class="box"></div>
</template>

<style scoped>
  .box {
    width: 100px;
    height: 100px;
    background: v-bind('props.color');
  }
</style>