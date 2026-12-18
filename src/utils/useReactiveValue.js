import { ref, isRef } from 'vue'

export function useReactiveValue(value) {
  if (isRef(value)) { return value }
  return ref(value)
}