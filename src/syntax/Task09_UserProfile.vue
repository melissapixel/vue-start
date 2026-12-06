<script setup>
  import { reactive } from 'vue'
  const user = reactive({
    name: 'Mel',
    age: 20,
    city: 'Saint Petersburg'
  })
</script>

<template>
  <div class="container">
    <h2>📝 Задание 9: "Профиль пользователя" (базовый reactive)</h2>
    
    <div class="task-section">
        <h3>ТЗ: Создай компонент редактирования профиля.</h3>
        
        <ol>
            <li>
                <strong>Создай объект через reactive:</strong>
                <pre><code>const user = reactive({
                name: 'Анна',
                age: 25,
                city: 'Москва'
              })</code></pre>
            </li>
            
            <li>
                <strong>Сделай три &lt;input&gt;, привязанных через v-model к user.name, user.age, user.city.</strong>
            </li>
            
            <li>
                <strong>Под каждым инпутом выведи текущее значение</strong> (просто через { user.name } и т.д.).
            </li>
            
            <li>
                <strong>Добавь кнопку "Сбросить"</strong>, которая возвращает все поля к начальным значениям.
                <div class="hint">
                    💡 <strong>Подсказка:</strong> используй <code>Object.assign(user, { name: 'Анна', age: 25, city: 'Москва' })</code>
                </div>
            </li>
        </ol>
    </div>

    <div class="result-section">
        <h3>🎯 Результат со стороны юзера:</h3>
        <p>
            Пользователь видит три поля с предзаполненными данными. Когда он печатает в любом поле, <strong>значение под инпутом обновляется мгновенно</strong>. После нажатия кнопки "Сбросить" <strong>все три поля одновременно возвращаются к исходным значениям</strong>.
        </p>
    </div>
  </div>

  <div class="container">
    <input id="name" name="name" type="text" placeholder="Ur name" v-model="user.name">
    <p>{{ user.name }}</p>
    <input id="age" name="age" type="text" placeholder="Ur age" v-model="user.age">
    <p>{{ user.age }}</p>
    <input id="city" name="city" type="text" placeholder="Ur city" v-model="user.city">
    <p>{{ user.city }}</p>

    <button @click="Object.assign(user, { name: 'Mel', age: 20, city: 'Saint Petersburg' })">Reset</button>
  </div>
</template>

<style lang="scss" scoped>

</style>