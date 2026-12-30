import { ref, computed } from 'vue'
import { defineStore } from 'pinia'


import { initPlanets } from '../data/initPlanets'

export const usePlanetsStore = defineStore('planets', () => {
  const planets = ref(initPlanets)

  const filter = ref('all')

  const filteredPlanets = computed(() => 
    filter.value === 'all' 
      ? planets.value 
      : planets.value.filter(p => p.type === filter.value)
  )

  return { planets, filter, filteredPlanets }
})