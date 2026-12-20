import { onMounted, onUnmounted } from 'vue'

export function useClickOutside(blockRef, callback) {

  const handleFunction = (event) => {
    if (!blockRef.value) return 
    if (!blockRef.value.contains(event.target)) {
      callback()
    }
  }

  onMounted(() => {
    document.addEventListener('click', handleFunction);
  })

  onUnmounted(() => {
    document.removeEventListener('click', handleFunction);
  })
}