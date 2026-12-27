<script setup>
  import NotificationsWidget from '../components/NotificationsWidget.vue';
  import RecentOrdersWidget from '../components/RecentOrdersWidget.vue';
  import StatsWidget from '../components/StatsWidget.vue';
</script>

<template>
  <div class="list">
    <StatsWidget />
  </div>
  <div class="block">
    <NotificationsWidget />
    <RecentOrdersWidget />
  </div>
</template>

<style scoped>
  .list {
    display: flex;
    justify-content: space-between;
    margin-bottom: 50px;
  }
  .block {
    display: flex;
    justify-content: space-around;
    align-items: center;
  }
</style>