<script setup>
  import { ref, watch } from 'vue'

  const count = ref(0)
  const history = ref([]);

  watch(count, (newCount, oldCount) => {
    history.value.push(`Было: ${oldCount}, стало: ${newCount}`);
    console.log(history.value);
  })
</script>

<template>
  <div class="container">
        <h3 class="task-title">🟢 Задание 11: "Счётчик с историей" (чистый watch)</h3>
        
        <div class="section">
            <div class="section-title">ТЗ:</div>
            <ol>
                <li>Создай <code>ref count</code> со значением 0.</li>
                <li>Создай <code>ref history</code> — пустой массив.</li>
                <li>Напиши <code>watch</code>, который следит за <code>count</code>.</li>
                <li>При каждом изменении <code>count</code> добавляй в <code>history</code> строку вида: "Было: X, стало: Y".</li>
                <li>Выведи <code>count</code> и кнопки <code>+</code> / <code>-</code>, а ниже — список <code>history</code> через <code>v-for</code>.</li>
            </ol>
        </div>

        <div class="section">
            <div class="section-title">🎯 Результат со стороны юзера:</div>
            <div class="result-box">
                <p>Пользователь жмёт "+" → счётчик становится 1, под ним появляется строка "Было: 0, стало: 1". Жмёт ещё раз "+" → появляется "Было: 1, стало: 2". Жмёт "-" → "Было: 2, стало: 1". <strong>История всех изменений растёт.</strong></p>
            </div>
        </div>

        <div class="tip-box">
            💡 <strong>Здесь ты поймёшь, как удобно получать <code>oldValue</code> и <code>newValue</code> в <code>watch</code>.</strong>
        </div>
  </div>
  <div class="container">
    <div>
      <button @click="count--">-</button>
      <p>{{ count }}</p>
      <button @click="count++">+</button>
    </div>

    <h3>История изменений:</h3>
    <ul>
      <li v-for="(item, index) in history" :key="index">
        {{ item }}
      </li>
    </ul>
    
  </div>
</template>

<style lang="scss" scoped>

</style>