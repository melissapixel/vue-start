import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSettingsStore = defineStore('settings', () => {
  // default value
  const theme = ref("light")
  const language = ref("ru")
  const fontSize = ref('medium')
  const notificationsEnabled = ref(true)
  
  function resetToDefaults() {
    theme.value = "light"
    language.value = "ru"
    fontSize.value = 'medium'
    notificationsEnabled.value = true
  }

  return { theme, language, fontSize, notificationsEnabled, resetToDefaults }
}, {
  persist: {
    key: 'app-settings'
  }
})