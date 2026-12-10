<script setup>
  import { ref, computed } from 'vue'

  const celsius = ref(0)

  const calc = computed({
    get() {
      return celsius.value * 9/5 + 32
    },
    set(fahrenheitInput) {
      celsius.value = (fahrenheitInput - 32) * 5/9
    }
  })
</script>

<template>
  <div class="container">
    <h2><span class="emoji">📝</span> Задание 26: Конвертер температур (Акцент на Геттер и Сеттер)</h2>
    
    <h3>ТЗ:</h3>
    <ol>
        <li>Создай два реактивных <code>ref</code>: <code>celsius</code> и <code>fahrenheit</code> (изначально можно сделать их <code>null</code> или <code>0</code>).</li>
        <li>Создай два поля ввода (<code>&lt;input type="number"&gt;</code>).</li>
        <li><strong>Главная задача:</strong> Сделай так, чтобы при вводе значения в поле Цельсия, Фаренгейт пересчитывался автоматически, и наоборот. Используй для этого один <code>computed</code> с геттером и сеттером, который будет связан с одним из полей (например, с Фаренгейтом), а второй пусть будет связан напрямую с <code>ref</code>.</li>
        <li>(Формула: <code>F = C * 9/5 + 32</code> | <code>C = (F - 32) * 5/9</code>)</li>
    </ol>

    <h3><span class="emoji">👀</span> Что видит юзер:</h3>
    <p>Юзер видит два поля. Он вводит <code>100</code> в поле Цельсия. В поле Фаренгейта мгновенно появляется <code>212</code>. Юзер стирает всё и вводит <code>32</code> в поле Фаренгейта. В поле Цельсия мгновенно появляется <code>0</code>. Синхронизация работает идеально в обе стороны.</p>

    <h3><span class="emoji">💡</span> Почему здесь <code>computed</code> (сеттер), а не функция/метод?</h3>
    <p>Потому что нам нужно <strong>двустороннее связывание (<code>v-model</code>)</strong>.</p>
    <p>Директива <code>v-model</code> в Vue требует, чтобы ей передавали изменяемую (writable) переменную. Ты не можешь написать <code>&lt;input v-model="convertToFahrenheit()"&gt;</code> — Vue выдаст ошибку, так как нельзя записать значение в результат выполнения функции.</p>
    <p>Обычно в таких случаях новички начинают писать костыли: <code>:value="fahrenheit" @input="updateFahrenheit"</code>. Это работает, но засоряет шаблон. <code>computed</code> с сеттером позволяет нам элегантно сказать Vue: "Считай это поле обычной переменной для <code>v-model</code>, но когда юзер будет в него писать, перехватывай это значение в <code>set()</code> и сам решай, какие исходные <code>ref</code> обновить".</p>
  </div>
  <div class="container">
    <input v-model="celsius" type="text" placeholder="celsius"/>
    <input v-model="calc" type="text" placeholder="fahrenheit"/>
  </div>
</template>

<style scoped>

</style>



<!-- ШАГ 1: Юзер печатает "212"
<input v-model="calc"> → поле показывает "212"

ШАГ 2: Vue вызывает сеттер
set("212") {
  celsius.value = ("212" - 32) * 5/9 = 100
}

ШАГ 3: celsius изменился на 100
celsius.value = 100

ШАГ 4: Vue видит, что calc зависит от celsius
Vue вызывает геттер:
get() {
  return 100 * 9/5 + 32 = 212
}

ШАГ 5: Поле обновляется
<input v-model="calc"> → поле показывает "212" -->