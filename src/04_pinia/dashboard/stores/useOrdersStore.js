import { defineStore } from 'pinia'
import { ref, computed } from 'vue'


import { initOrders } from '../data/initOrders'

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref(initOrders)

  const newOrdersCount = computed(() => {
    return orders.value.filter(item => item.status === 'new').length
  })

  return { orders, newOrdersCount }
}) 