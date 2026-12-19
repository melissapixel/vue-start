import { ref, watch, onUnmounted } from 'vue'

export function useDebouncedValue(source, delay = 300) {
  const debouncedValue = ref()
  let timerId

  watch(source, (newValue) => {
    clearTimeout(timerId)
    timerId = setTimeout(() => {
      debouncedValue.value = newValue
    }, delay);
  })

  onUnmounted(() => {
    clearTimeout(timerId)
  })

  return debouncedValue
}