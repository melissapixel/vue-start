import { ref, onUnmounted, computed } from 'vue'

export function useWindowSize() {
  const width = ref(window.innerWidth)
  const height = ref(window.innerHeight)

  function handleResize() {
    width.value = window.innerWidth
    height.value = window.innerHeight
  }

  window.addEventListener("resize", handleResize);

  onUnmounted(() => {
    window.removeEventListener("resize", handleResize);
  })

  const breakpoint = computed(() => {
    if (width.value < 768) {
      return 'mobile'
    } else if (768 <= width.value && width.value < 1024) {
      return 'tablet'
    } else {
      return 'desktop'
    }
  })

  return { width, height, breakpoint }
}