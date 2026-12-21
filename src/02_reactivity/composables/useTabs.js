import { ref } from 'vue';

export function useTabs(tabs, initialTab) {
  const activeTab = ref(initialTab)

  function setActiveTab(tabId) {
    activeTab.value = tabId
  }

  return { activeTab, setActiveTab }
}