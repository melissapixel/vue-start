import { ref, computed } from 'vue'
import { defineStore } from 'pinia'


import { initPlanets } from '../data/initPlanets'

export const usePlanetsStore = defineStore('planets', () => {
  const planets = ref(initPlanets)

  return { planets }
})