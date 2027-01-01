import { defineStore } from 'pinia'
import { ref, computed } from 'vue'


import { shopList } from '../data/shopList'

export const useShopStore = defineStore('shop', () => {

  function buyItem(id) {
    console.log(`buy ${id}`);
  }

  return { shopList, buyItem }
})