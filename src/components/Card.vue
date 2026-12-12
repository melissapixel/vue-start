<script setup>
  const emit = defineEmits(['add-to-cart', 'add-to-favorite'])
  const props = defineProps({
    name: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      default: 0
    }
  })
</script>

<template>
  <div class="card">
    <h4>{{ name }}</h4>
    <p>Price: {{ price }} RUB</p>

    <div class="buttons">
      <button @click="emit('add-to-favorite', props.name)">Add to favorite</button>
      <button @click="emit('add-to-cart', props.name)">Add to cart</button>
    </div>
  </div>
</template>

<style scoped>
  .card {
    padding: 10px;
    background: #d5d5d5;
    border: 2px solid black;
    text-align: center;
  }
</style>