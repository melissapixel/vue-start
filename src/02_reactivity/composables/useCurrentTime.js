import { ref, onUnmounted } from 'vue'

export function useCurrentTime() {
  const time = ref(new Date());
  
  const timerId = setInterval(() => {
    time.value = new Date()
  }, 1000);

  onUnmounted(() => {
    clearInterval(timerId)
  })

  return { time }
}