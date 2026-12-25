<script setup>
  import AllProducts from '../components/allProducts.vue';
  import Header from '../components/Header.vue';

  import { useCartStore } from '../stores/useCartStore.js';

  const cartStore = useCartStore()

  console.log(cartStore.cart)
</script>

<template>
  <Header :totalItems="cartStore.totalItems"/>
  <router-link :to="{ name: 'cart' }">Cart</router-link>
  <ul class="cards">
    <AllProducts 
      v-for="item in cartStore.items" :item="item" :key="item.id"
      @add-to-cart="cartStore.addTocart"
    />
  </ul>
</template>

<style scoped>
  .cards {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
</style>