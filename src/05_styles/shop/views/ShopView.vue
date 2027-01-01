<script setup>
  import ItemCard from '../components/ItemCard.vue';

  import { useShopStore } from '../stores/useShopStore';
  const shopStore = useShopStore()
</script>

<template>
  <ul class="cards">
    <ItemCard v-for="item in shopStore.shopList" :item="item" @buyItem="shopStore.buyItem" :key="item.id"/>
  </ul>
  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tempore eius, corrupti suscipit vel itaque earum, nesciunt sapiente illum beatae amet vero accusamus ipsam neque nemo rem architecto placeat! Aspernatur, quam.</p>
</template>


<style lang="scss" scoped>
  .cards {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 10px;

    list-style: none;
  }
</style>