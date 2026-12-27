<script setup>
  import { useStatsStore } from '../stores/useStatsStore.js';
  const stateStore = useStatsStore()
</script>

<template>
  <div class="card card--pink">
    <h3>Orders</h3>
    <p>{{ stateStore.totalOrders }}</p>
  </div>
  <div class="card card--blue">
    <h3>Users</h3>
    <p>{{ stateStore.totalUsers }}</p>
  </div>
  <div class="card card--green">
    <h3>Revenue</h3>
    <p>{{ stateStore.revenue }}</p>
  </div>
</template>

<style scoped>
  .card {
    padding: 30px;
    display: flex;
    flex-direction: column;
    align-items: center;
    border-radius: 20px;
    min-width: 100px;
  }
  .card--pink {
    background: #FFD1DC;
  }
  .card--blue {
    background: #AEC6CF;
  }
  .card--green {
     background: #77DD77;
  }
</style>