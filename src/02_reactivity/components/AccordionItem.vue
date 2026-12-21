<script setup>
  const props = defineProps(['item', 'isOpen'])
  const emit = defineEmits(['toggle'])
</script>

<template>
  <li @click="emit('toggle', item.id)">
    <p>{{ item.title }}</p>
    <span>{{ isOpen ? "▴" : "▾" }}</span>
  </li>
  <p v-if="isOpen">{{ item.content }}</p>
</template>

<style scoped>
  li {
    display: flex;
    align-items: center;
    gap: 20px;
    list-style: none;
    padding: 10px;
  }
</style>