<script setup>
  import { ref } from 'vue'

  const searchQuery = ref("");

  function clearInput() { searchQuery.value = ""; }
  function search() { console.log("Search:", searchQuery.value) }
</script>

<template>
  <div class="container">
    <h3>🎯 Задание 19: Горячие клавиши</h3>

    <p><strong>Легенда:</strong> Делаем поле поиска. Пользователь вводит запрос и жмёт <code>Enter</code>, чтобы искать. А если передумал — жмёт <code>Escape</code>, чтобы очистить поле.</p>

    <p><strong>Задача:</strong></p>
    <ul>
      <li>Создай <code>&lt;input&gt;</code> с <code>v-model</code> на переменную <code>searchQuery</code></li>
      <li>При нажатии <strong>Enter</strong> — выводи в консоль: <code>"Ищем: {searchQuery}"</code></li>
      <li>При нажатии <strong>Escape</strong> — очищай <code>searchQuery</code> (делай её пустой строкой)</li>
    </ul>

    <p><strong>Какие модификаторы использовать:</strong> <code>.enter</code> и <code>.esc</code> (или <code>.escape</code>)</p>

    <p><strong>Ожидаемое поведение:</strong></p>
    <ul>
      <li>Набираешь "Vue" → жмёшь <strong>Enter</strong> → в консоли <code>"Ищем: Vue"</code></li>
      <li>Жмёшь <strong>Esc</strong> → поле очищается</li>
    </ul>
  </div>
  <div class="container">
    <input type="search" v-model="searchQuery" @keyup.enter="search" @keyup.esc="clearInput">
  </div>
</template>

<style lang="scss" scoped>

</style>