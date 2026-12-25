import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useProfileStore = defineStore('profile', () => {
  
  const isEditing = ref(false)

  const userData = ref({
    name: "",
    email: "",
    bio: ""
  });
  
  const userDataDraft = ref({
    name: "",
    email: "",
    bio: ""
  })

  function openEdit() {
    isEditing.value = true
    userDataDraft.value = {...userData.value}
  }

  function saveUserData() {
    console.log("Data is saved")
    userData.value = {...userDataDraft.value}
  }

  function closeEdit() {
    isEditing.value = false
  }
 
  return { isEditing, userData, userDataDraft, openEdit, saveUserData, closeEdit }
})
