<template>
  <header>
    <h1>📋 Todo App</h1>
    <nav>
      <a href="">[ Главная ]</a>
      <a href="">[ Статистика ]</a>
    </nav>
    <div><p>Theme</p></div>
  </header>
</template>

<script setup>

</script>

<style lang="scss" scoped>
  header {
    display: flex;
    align-items: center;
    justify-content: space-between;

    h1 {
      color: $primary;
    }

    nav {
      display: flex;
      gap: 20px;
    }
  }
</style>