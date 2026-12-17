<script setup>
  import { reactive } from 'vue'

  const profile = reactive({
    name: "",
    email: "",
    age: 0,
    bio: ""
  })
</script>

<template>
  <div class="container">
    <h2>📝 Задание 23: Форма профиля пользователя</h2>

    <div class="legend">
      <strong>Легенда:</strong><br>
      У нас есть страница редактирования профиля. Пользователь может менять своё имя, email, возраст и биографию по отдельности (через разные input'ы). Сам объект пользователя мы <strong>никогда не переприсваиваем целиком</strong> — только мутируем его поля.
    </div>

    <h3>Что нужно сделать:</h3>
    <ol>
      <li>
        Создай реактивный объект <code>profile</code> с помощью <code>reactive()</code> со следующими полями:
        <ol>
          <li><code>name</code> (строка)</li>
          <li><code>email</code> (строка)</li>
          <li><code>age</code> (число)</li>
          <li><code>bio</code> (строка)</li>
        </ol>
      </li>
      <li>В шаблоне создай 4 input'а, привязанных через <code>v-model</code> к каждому полю.</li>
      <li>Добавь кнопку <strong>"Сбросить биографию"</strong>, которая очищает только поле <code>bio</code> (оставляет пустую строку).</li>
      <li>Выведи в шаблон текущее значение <code>profile</code> как JSON (через <code>JSON.stringify</code>), чтобы видеть, что реактивность работает.</li>
    </ol>

    <div class="goal">
      <strong>🎯 Цель задания:</strong> почувствовать, что с <code>reactive</code> не нужен <code>.value</code>, и что мутация отдельных полей работает "из коробки".
    </div>
  </div>
  <div class="container">
    <input type="text" placeholder="name" v-model="profile.name">
    <input type="text" placeholder="email" v-model="profile.email">
    <input type="number" placeholder="age" v-model="profile.age">
    <input type="text" placeholder="bio" v-model="profile.bio">

    <button @click="profile.bio = ''">Reset biography</button>

    <p>{{ JSON.stringify(profile) }}</p>
  </div>
</template>

<style scoped>

</style>