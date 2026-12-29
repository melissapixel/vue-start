<script setup>
  import NewsItem from './NewsItem.vue';

  const props = defineProps(['news'])
</script>

<template>
  <ul>
    <NewsItem v-for="item in news" :key="item.id" :item="item"></NewsItem>
  </ul>
</template>

<style lang="scss" scoped>
  ul {
    max-width: 40%;
    margin: 0 auto;
    list-style: none;

    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }
</style>