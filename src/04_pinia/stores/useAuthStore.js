import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('', () => {
  const isAuth = ref(false)

  const user = ref({
    id: 1,
    name: "",
    email: "",
  })
  
  function addUser() {
    isAuth.value = true
    console.log("Data is saved")
  }

  return { isAuth, user, addUser }
})