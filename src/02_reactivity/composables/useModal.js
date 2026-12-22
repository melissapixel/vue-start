import { ref } from 'vue'

export function useModal() {
  const isOpen = ref(false)

  function toOpenModal() { isOpen.value = true }
  function toCloseModal() { isOpen.value = false }

  return { isOpen, toOpenModal, toCloseModal }
}