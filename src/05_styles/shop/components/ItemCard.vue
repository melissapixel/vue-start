<script setup>
  import { useRouter } from 'vue-router'
  const router = useRouter()

  const props = defineProps(['item', 'detail'])
  const emit = defineEmits(['buyItem'])
</script>

<template>
  <li class="card" :class="{ 'card--detail': detail }" @click="router.push('/item/' + item.id)">
    <span class="card__icon">{{ item.icon }}</span>
    <div class="card__info">
      <h3 class="card__name">{{ item.name }}</h3>
      <p class="card__price">{{ item.price }} 💰</p>
    </div>
    <p v-if="detail">{{ item.desc }}</p>
    <p v-if="detail">{{ item.rarity }}</p>
    <button class="card__action" @click.stop="emit('buyItem', item.id)">Buy it</button>
  </li>
</template>

<style lang="scss" scoped>
  .card {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    
    width: 200px;
    height: auto;
    text-align: center;
    padding: 10px;
    background: #cacaca;

    &__info {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;

      height: 100%;
      width: 100%;
    }

    &__icon, &__price {
      margin-bottom: 15px;
    }
    &__action {
      margin-top: auto;
    }
  }

.card--detail {
  width: 80%;
  height: calc(100dvh - 72px); 
  margin: 0 auto;

  .card__icon {
    font-size: 8rem; /* Or any size like 48px, 200%, etc. */
  }
}
</style>