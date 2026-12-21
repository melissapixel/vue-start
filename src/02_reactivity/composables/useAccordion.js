import { ref } from 'vue'

export function useAccordion(items) {
  const openItems = ref(new Set())

  function isOpen(id) {
    return openItems.value.has(id)
  }

  function toggle(id) {
    if (openItems.value.has(id)) {
      openItems.value.delete(id);
    } else {
      openItems.value.add(id);
    }
  }

  function openAll() {
    items.forEach(item => openItems.value.add(item.id))
  }

  function closeAll() {
    openItems.value.clear()
  }

  return { isOpen, toggle, openAll, closeAll }
}