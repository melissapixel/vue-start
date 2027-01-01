<script setup>
  import { useSidebarStore } from '../stores/useSidebarStore';
  const useSidebar= useSidebarStore()
  
</script>

<template>
  <aside>
    <div class="links">
      <RouterLink :to="{ name: 'dashboard-home' }">
        <span class="icon">📊 </span>
        <Transition name="slide-left">
          <p v-if="useSidebar.isSidebarOpen">Обзор</p>
        </Transition>
      </RouterLink>
      <RouterLink :to="{ name: 'dashboard-analitic' }">
        <span class="icon">📈</span>
        <Transition name="slide-left">
          <p v-if="useSidebar.isSidebarOpen">Аналитика</p>
        </Transition>
      </RouterLink>
      <RouterLink :to="{ name: 'dashboard-analitic' }">
        <span class="icon">📄 </span>
        <Transition name="slide-left">
          <p v-if="useSidebar.isSidebarOpen">Отчеты</p>
        </Transition>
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
      gap: 20px;
    }
  }
</style>