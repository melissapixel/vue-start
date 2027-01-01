<script setup>
  import { useMetricsStore } from '../stores/useMetricsStore';
  const useMetrics = useMetricsStore()

  import MetricWidget from '../components/MetricWidget.vue';
</script>

<template>
  <ul class="cards">
    <li v-for="metric in useMetrics.metrics" :key="metric.id">
      <MetricWidget :data="metric" />
    </li>
  </ul>
</template>

<style lang="scss" scoped>
.cards {
  height: 100%;

  display: flex;
  gap: 80px;
  flex-wrap: wrap;

  overflow: hidden;
  list-style: none;
  
  padding: 16px;
  box-sizing: border-box;
}


</style>