<script setup>
  const props = defineProps(['item'])
  const emit = defineEmits(['add-to-cart'])
</script>

<template>
  <li class="card">
    <p>{{ item.name }}</p>
    <span>Price: {{ item.price }}</span>
    <button @click="emit('add-to-cart', item.id)">Add to Cart</button>
  </li>
</template>

<style scoped>
  .card {
    list-style: none;
    display: flex;
    flex-direction: column;
    max-width: 150px;
    align-items: center;
    gap: 10px;
    p {
      font-size: large;
      font-weight: 600;
    }
    button {
      border: none;
      padding: 5px;
      border-radius: 5px;
    }
  }
</style>