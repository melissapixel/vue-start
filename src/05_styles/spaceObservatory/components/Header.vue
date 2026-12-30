<script setup>
  import { usePlanetsStore } from '../stores/usePlanetsStore';
  const PlanetsStore = usePlanetsStore()
</script>

<template>
  <header class="glass-panel">
    <h1 class="title">🪐 Обсерватория</h1>
    <nav>
      <button @click="PlanetsStore.filter = 'all'">[Все]</button>
      <button @click="PlanetsStore.filter = 'gas'">[Газовые]</button>
      <button @click="PlanetsStore.filter = 'rocky'">[Каменные]</button>
    </nav>
  </header>
</template>

<style lang="scss" scoped>
  header {
    display: flex;
    align-items: center;
    justify-content: space-between;

    margin-bottom: 30px;

    h1 {
      font-size: 3.5rem;
      font-weight: 700;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      text-shadow: 0 0 30px rgba(102, 126, 234, 0.3);
    }

    nav {
      display: flex;
      gap: 30px;
    }
  }
</style>