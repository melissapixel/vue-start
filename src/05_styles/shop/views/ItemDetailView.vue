<script setup>
  import { computed } from 'vue'

  import { useRouter } from 'vue-router'
  const router = useRouter()

  import { useShopStore } from '../stores/useShopStore';
  const shopStore = useShopStore()

  import ItemCard from '../components/ItemCard.vue';

  const props = defineProps({
    id: {
      type: [String, Number],
      required: true
    }
  })

  function getItemDetail(id) {
    return shopStore.shopList.find(item => String(item.id) === String(id))
  }

  const item = computed(() => getItemDetail(props.id))
</script>

<template>
  <a href="#" @click.prevent="router.back()">← Назад</a>
  <ItemCard :item="item" :detail="true" @buyItem="shopStore.buyItem" :key="item.id"/>
</template>


<style lang="scss" scoped>

</style>