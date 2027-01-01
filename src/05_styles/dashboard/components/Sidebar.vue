<script setup>
  import { useSidebarStore } from '../stores/useSidebarStore';
  const useSidebar= useSidebarStore()
  
</script>

<template>
  <aside>
    <div class="links">
      <RouterLink :to="{ name: 'dashboard-home' }">Обзор</RouterLink>
      <p>📈 Аналитика </p>
      <p>📄 Отчеты</p>
    </div>

    <span @click="useSidebar.openSidebar">{{ useSidebar.isSidebarOpen ? '[⛌ Закрыть]' :  '≡' }}</span>
  </aside>
</template>

<style lang="scss" scoped>

  aside, .links {
    width: 250px;
    display: flex;
    flex-direction: column;
  }
  .links {
    height: 100%;
    display: flex;
    margin-bottom: 20px;
    justify-content: space-between;
  }
</style>