import { ref } from 'vue'

export function useOnlineStatus() {
  const status = ref(navigator.onLine)

  window.addEventListener("offline", () => {
    status.value = false
  });

  window.addEventListener("online", () => {
    status.value = true
  });
  
  return status
}