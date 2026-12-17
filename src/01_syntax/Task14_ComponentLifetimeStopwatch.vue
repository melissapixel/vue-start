<script setup>
  import { ref } from 'vue'
  import Timer from './Timer.vue'

  const isShow = ref(false)
</script>

<template>
  <div class="container">
    <h2>📝 Задание 14: Секундомер жизни компонента</h2>

    <h3>Задача:</h3>
    <p>
      Создай компонент, который показывает, сколько секунд он "живёт" на экране. 
      Счётчик должен тикать каждую секунду. Когда компонент удаляется — таймер 
      должен корректно остановиться (чтобы не жрать память).
    </p>

    <h3>Подсказка:</h3>
    <ul>
      <li>Используй <code>ref</code> для счётчика.</li>
      <li>В каком хуке ты запустишь <code>setInterval</code>?</li>
      <li>В каком хуке ты его остановишь через <code>clearInterval</code>?</li>
      <li>
        Для удаления компонента используй <code>v-if</code> на родителе + кнопку 
        "показать/скрыть".
      </li>
    </ul>

    <h3>🎯 Результат со стороны пользователя:</h3>
    <p>
      Пользователь видит кнопку "Показать компонент". Нажимает — появляется блок 
      с числом <strong>0</strong>, которое каждую секунду увеличивается 
      (<em>1, 2, 3...</em>). Нажимает "Скрыть" — блок исчезает. Если снова показать — 
      счётчик стартует заново с <strong>0</strong> (значит, старый таймер действительно 
      очистился, а не продолжает тикать в памяти!).
    </p>
  </div>
  <div class="container">
    <button @click="isShow = true" v-if="!isShow">Show</button>
    <button @click="isShow = false" v-if="isShow">Not Show</button>

    <Timer v-if="isShow" />
  </div>
</template>

<style lang="scss" scoped>

</style>