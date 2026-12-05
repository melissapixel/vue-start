<script setup>
  import { ref } from 'vue'
  const name = ref("");
</script>

<template>
  <div class="container">
    <h2>🔵 Задание 7: Приветствие по имени</h2>

    <h3>Цель:</h3>
    <p>Отработать <code>v-model</code>, <code>v-if</code> и интерполяцию в связке.</p>

    <h3>Что нужно сделать:</h3>
    <p>Создай компонент. Переменная:</p>
    <ul>
        <li><code>name</code> — пустая строка</li>
    </ul>

    <h3>В шаблоне:</h3>
    <ol>
        <li>Инпут с плейсхолдером "Как тебя зовут?", связанный через <code>v-model</code> с <code>name</code>.</li>
        <li>Блок <code>&lt;div&gt;</code>, который показывается только если <code>name</code> не пустая (используй <code>v-if="name"</code> — пустая строка во Vue считается <code>false</code>).</li>
        <li>Внутри этого блока выведи: <code>&lt;h3&gt;Привет, { name }! 👋&lt;/h3&gt;</code> и <code>&lt;p&gt;Рады видеть тебя в нашем приложении.&lt;/p&gt;</code>.</li>
        <li>Если <code>name</code> пустая, вместо блока покажи <code>&lt;p&gt;Введите имя, чтобы продолжить&lt;/p&gt;</code> (используй <code>v-else</code>).</li>
    </ol>

    <h3>🎯 Желаемый результат:</h3>
    <ul>
        <li>Изначально на странице только инпут и текст "Введите имя, чтобы продолжить".</li>
        <li>Начинаешь печатать "Анна" → приветствие исчезает, появляется блок "Привет, Анна! 👋" и текст ниже.</li>
        <li>Стираешь всё из инпута → блок исчезает, снова появляется подсказка "Введите имя...".</li>
    </ul>

    <h3>💡 Подсказка:</h3>
    <p><code>v-else</code> должен идти <strong>сразу</strong> после элемента с <code>v-if</code>, без других тегов между ними.</p>
  </div>
  <div class="container">
    <input type="text" placeholder="Как тебя зовут?" v-model="name"/>
    <div v-if="name">
      <h3>Привет, {{ name }}! 👋</h3>
      <p>Рады видеть тебя в нашем приложении.</p>
    </div>
    <p v-else>Введите имя, чтобы продолжить</p>
  </div>
</template>

<style scoped>

</style>