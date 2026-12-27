import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useStatsStore = defineStore('stats', () => {
  // fake data
  const totalOrders = ref(142)
  const totalUsers = ref(89)
  const revenue = ref(245000)

  const formattedRevenue = ref((revenue).toLocaleString('ru-RU', { style: 'currency', currency: 'RUB' }))

  function refreshStats() {
    totalOrders.value = totalOrders.value * 1.1
    totalUsers.value = totalUsers.value * 1.1
    revenue.value = revenue.value * 1.1
  }

  return { totalOrders, totalUsers, revenue, formattedRevenue, refreshStats }
})