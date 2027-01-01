<script setup>
  import { useSidebarStore } from '../stores/useSidebarStore';
  const useSidebar= useSidebarStore()
  
</script>

<template>
  <aside>
    <div class="links">
      <RouterLink :to="{ name: 'dashboard-home' }">
        <span class="icon">📊 </span>
        <p :class="{ close: !useSidebar.isSidebarOpen }">Обзор</p>
      </RouterLink>
      <RouterLink :to="{ name: 'dashboard-analitic' }">
        <span class="icon">📈</span>
        <p :class="{ close: !useSidebar.isSidebarOpen }">Аналитика</p>
      </RouterLink>
      <RouterLink :to="{ name: 'dashboard-analitic' }">
        <span class="icon">📄 </span>
        <p :class="{ close: !useSidebar.isSidebarOpen }">Отчеты</p>
      </RouterLink>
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

    a {
      display: flex;
      .close {
        display: none;
      }
    }
  }
</style>