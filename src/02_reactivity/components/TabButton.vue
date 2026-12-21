<script setup>
  const props = defineProps(['tab', 'activeTab'])
  const emit = defineEmits(['setActiveTab'])
</script>

<template>
  <button class="tab" :class="{ active: activeTab === tab.id }" @click="emit('setActiveTab', tab.id)" :disabled="tab.disabled">[ {{ tab.id }} ]</button>
</template>

<style scoped>
  .tab {
    padding: 5px 10px;
  }
  .active {
    padding-bottom: 10px;
    background: #b9b8b8;
  }
</style>