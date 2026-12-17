<script setup>
  import { ref } from 'vue'

  const subscribers = ref([]);
  const newSubscriber = ref("");

  function addSubscriber() {
    if (newSubscriber.value !== "") {
      subscribers.value.push(newSubscriber.value)
      newSubscriber.value = ""
    }
  }
</script>

<template>
  <div class="container">
      <h2>🎯 Задание 17: Форма без перезагрузки</h2>
    
    <p>
      <strong>Легенда:</strong> Делаем форму подписки на рассылку. 
      Пользователь вводит email и жмёт "Подписаться".
    </p>

    <p><strong>Задача:</strong></p>
    <ul>
      <li>Создай компонент с формой (один <code>&lt;input type="email"&gt;</code> и кнопка <code>&lt;button type="submit"&gt;</code>)</li>
      <li>При сабмите страница <strong>НЕ должна перезагружаться</strong> (это ключевое!)</li>
      <li>Введённый email должен добавляться в массив <code>subscribers</code></li>
      <li>Под формой выведи список подписчиков через <code>v-for</code></li>
    </ul>

    <p>
      <strong>Какой модификатор использовать:</strong> 
      <code>.prevent</code>
    </p>

    <p>
      <strong>Ожидаемое поведение:</strong> 
      Вводишь email → жмёшь Enter или кнопку → email появляется в списке, страница не моргает.
    </p>
  </div>
  <div class="container">

    <form action="#" @submit.prevent="addSubscriber">
      <input type="text" v-model.trim="newSubscriber">
      <button type="submit">Add</button>
    </form>

    <ul>
      <li v-for="subscriber in subscribers">
        <p>{{ subscriber }}</p>
      </li>
    </ul>

  </div>
</template>

<style lang="scss" scoped>

</style>