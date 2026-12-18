<script setup>
  const props = defineProps(['name'])
  const price = defineModel('price')
  const quantity = defineModel('quantity')

</script>

<template>
  <li>
    <p>{{ name }}</p>
    <input type="text" v-model="price">
    <div class="blockChangeQuan">
      <button @click="quantity--">-</button>
      <p>{{ quantity }}</p>
      <button @click="quantity++">+</button>
    </div>
  </li>
</template>

<style scoped>
  li {
    display: flex;
    width: 100%;
    gap: 30px;

    .blockChangeQuan {
      display: flex;
      gap: 5px;
    }
  }
</style>