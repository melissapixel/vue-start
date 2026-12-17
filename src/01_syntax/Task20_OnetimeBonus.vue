<script setup>
  import { ref } from 'vue'

  const score = ref(0);

</script>

<template>
  <div class="container">
    <h2>🎯 Задание 20: Одноразовый бонус</h2>

    <p>
      <strong>Легенда:</strong> Делаем игру. У игрока есть <strong>один шанс</strong>
      нажать на секретную кнопку, чтобы получить бонусные очки. После первого нажатия
      кнопка должна «сгореть» — больше не реагировать.
    </p>

    <h2>Задача</h2>
    <ul>
      <li>Создай кнопку «🎁 Забрать бонус»</li>
      <li>
        При первом клике:
        <ul>
          <li>Увеличь переменную <code>score</code> на 100</li>
          <li>Выведи в консоль: <code>"Бонус получен!"</code></li>
        </ul>
      </li>
      <li>
        При повторных кликах — <strong>ничего не должно происходить</strong>
        (ни в консоли, ни со <code>score</code>)
      </li>
    </ul>

    <p>
      <strong>Какой модификатор использовать:</strong> <code>.once</code>
    </p>

    <p class="expected">
      <strong>Ожидаемое поведение:</strong> Первый клик → +100 очков.
      Второй, третий, десятый клик → тишина.
    </p>
  </div>
  <div class="container">
    <button @click.once="score += 100">🎁 Забрать бонус</button>

    <p v-if="score > 0">score is: {{ score }}</p>
  </div>
</template>

<style lang="scss" scoped>

</style>