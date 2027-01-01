import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

import { initMetrics } from '../data/initMetrics'

export const useMetricsStore = defineStore('Metrics', () => {
  const metrics = ref(initMetrics)

  return { metrics }
})