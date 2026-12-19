import { ref } from 'vue'

export function useCounter(initialValue = 0, step = 1) {
  const count = ref(initialValue)

  function increment() { count.value += step }
  function decrement() { count.value -= step }
  function reset() { count.value =  initialValue }

  return { count, increment, decrement, reset }
}