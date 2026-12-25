<script setup>
  const props = defineProps(['item'])
  const emit = defineEmits(['add-to-cart', 'delete-qty-from-cart', 'delete-from-cart'])

</script>

<template>
  <li class="card">
    <p>{{ item.name }}</p>
    <span>Price: {{ item.price }}</span>

    <div class="quantityBlock">
      <button @click="emit('add-to-cart', item.id)">+</button>
      <p>{{ item.quantity }}</p>
      <button @click="emit('delete-qty-from-cart', item.id)" :disabled="item.quantity <= 0">-</button>
    </div>

    <button @click="emit('delete-from-cart', item.id)">Delete</button>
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
    .quantityBlock {
      display: flex;
      gap: 20px;
    }
  }
</style>