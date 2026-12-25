<script setup>
  import AllCart from '../components/allCart.vue';
  import Header from '../components/Header.vue';

  import { useCartStore } from '../stores/useCartStore.js';

  const cartStore = useCartStore()
</script>

<template>
  <Header :totalItems="cartStore.totalItems"/>

  <ul class="cards" v-if="!cartStore.isEmpty">
    <AllCart
      v-for="item in cartStore.cart" :item="item" :key="item.id"
      @add-to-cart="cartStore.addTocart"
      @delete-qty-from-cart="cartStore.deleteQtyFromCart"
      @delete-from-cart="cartStore.deleteFromCart"
    />
  </ul>
  <div v-else>
    <p>Add items in cart</p>
  </div>

  <hr>
  <p>{{ cartStore.totalSum }}</p>

  <button @click="cartStore.clearCart">Reset Cart</button>

</template>

<style scoped>
  .cards {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
</style>