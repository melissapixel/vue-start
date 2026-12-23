import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTestStore = defineStore('test', () => {
  const message = ref('Pinia установлена и работает! 🎉')
  return { message }
})