import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {

  const isAuth = ref(false)

  function login(email, password) {
    if (email === "jane.doe@gmail.com" && password === "jane.doe@gmail.com") {
      isAuth.value = true
      console.log("yes")
      return true
    }
    console.log("noo")
    return false
  }

  function logOut() {
    isAuth.value = false
  }

  return { isAuth, login, logOut }
})
