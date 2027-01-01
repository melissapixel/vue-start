<script setup>
  const props = defineProps(['item'])
  const emit = defineEmits(['buyItem'])
</script>

<template>
  <li class="card">
    <span class="card__icon">{{ item.icon }}</span>
    <div class="card__info">
      <h3 class="card__name">{{ item.name }}</h3>
      <p class="card__price">{{ item.price }} 💰</p>
    </div>
    <button class="card__action" @click="emit('buyItem', item.id)">Buy it</button>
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
</style>