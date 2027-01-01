<script setup>
  const props = defineProps(['data'])
</script>

<template>
  <div class="card">
    <h2 class="card__title">{{ data.icon }}  {{ data.title }}</h2>
    <div class="changeBlock">
      <p>${{ data.change }}</p>
      <span
        class="card__trend"
        :class="data.trend === 'up' ? 'card__trend--up' : 'card__trend--down'"
      >
        ({{ data.trend === 'up' ? '↑' : '↓' }} {{ Math.abs(data.change) }}%)
      </span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .card {
    display: flex;
    flex-direction: column;

    padding: 20px 60px;
    text-align: center;
    background: #dfdfdf;
    border-radius: 10px;

    height: 200px;
    width: 300px;

    &__title {
      margin-bottom: 20px;
    }
    &__trend--up {
      color: #16a34a; /* Green */
    }

    &__trend--down {
      color: #dc2626; /* Red */
    }
  }
</style>