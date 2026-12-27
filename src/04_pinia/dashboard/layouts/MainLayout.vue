<script setup>
  import { useLayoutStore } from '../stores/useLayoutStore';
  const layoutStore = useLayoutStore();

  import { useAuthStore } from '../stores/useAuthStore';
  const authStore = useAuthStore()

  import { useRouter } from 'vue-router'
  const router = useRouter()

  function handlerLogOut() {
    authStore.logOut()
    router.push('/login')
  }
</script>

<template>
  <div class="app">
    <header>
      <h1>Logo</h1>
      <span>Name of User</span>
      <button @click="handlerLogOut">Log out</button>
    </header>
    <div class="layout-container">
      <nav>
        <h3 @click="layoutStore.toggleSidebarCollapsed">☰ {{ layoutStore.isSidebarCollapsed ? "" : "Развернуть"}}</h3>
        <div class="links" :class="{ short: layoutStore.isSidebarCollapsed }">

          <RouterLink :to="{ name: 'dashboard' }">
            <span>📊</span>
            <p>Dashboard</p>
          </RouterLink>

          <RouterLink :to="{ name: 'setting' }">
            <span>⚙️</span>
            <p>Settings</p>
          </RouterLink>

          <RouterLink :to="{ name: 'orders' }">
            <span>📦</span>
            <p>Orders</p>
          </RouterLink>

        </div>
      </nav>

      <main>
        <router-view />
      </main>

    </div>

  </div>
</template>

<style scoped>
  .app {
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .layout-container {
      display: flex;
      nav {
        .links {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 60px;
          flex: 1;
          a {
            display: flex;
            align-items: center;
            gap: 10px;
          }
        }
        .links.short {
          flex: 4;
          p {
            display: none;
          }
        }
      }
      main {
        padding: 50px;
        flex: 3;
      }
    }
  }
</style>