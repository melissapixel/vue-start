<script setup>
  import { reactive } from 'vue'

  const user = reactive({
    name: 'Mel',
    age: 20
  })

  function randomBehavior() {
    user.age = 15
    user.email = 'test@mail.com'
    delete user.name
  }
</script>

<template>
  <div class="container">
  
  <h2 style="color: #42b883; margin-top: 0; margin-bottom: 16px; border-bottom: 2px solid #42b883; padding-bottom: 12px; font-size: 24px;">
    📝 Задание 1: "Угадай поведение" <span style="font-size: 0.8em; color: #666666; font-weight: normal;">(Классика собеса)</span>
  </h2>

  <div style="background-color: #f0fdf4; padding: 16px; border-left: 4px solid #42b883; border-radius: 6px; margin-bottom: 24px;">
    <strong style="color: #166534; display: block; margin-bottom: 4px;">Контекст:</strong>
    <span style="color: #333333;">В реальных проектах джуны часто сталкиваются с тем, что "я поменял данные, а экран не обновился". Это задание на понимание, что Proxy видит, а что — нет.</span>
  </div>

  <h3 style="color: #35495e; margin-bottom: 12px; font-size: 18px;">Задача:</h3>
  <p style="margin-bottom: 12px; color: #444444;">
    Напиши небольшой компонент (или просто скрипт с <code style="background-color: #f1f5f9; padding: 2px 6px; border-radius: 4px; color: #c7254e; font-family: 'Courier New', Courier, monospace; font-size: 0.95em;">reactive</code> / <code style="background-color: #f1f5f9; padding: 2px 6px; border-radius: 4px; color: #c7254e; font-family: 'Courier New', Courier, monospace; font-size: 0.95em;">ref</code>), где:
  </p>

  <ul style="list-style: none; padding-left: 0; margin-bottom: 24px; color: #444444;">
    <li style="margin-bottom: 10px; padding-left: 24px; position: relative;">
      <span style="position: absolute; left: 0; color: #42b883; font-weight: bold;">✓</span>
      Создается реактивный объект <code style="background-color: #f1f5f9; padding: 2px 6px; border-radius: 4px; color: #c7254e; font-family: 'Courier New', Courier, monospace;">user</code> с полями <code style="background-color: #f1f5f9; padding: 2px 6px; border-radius: 4px; color: #c7254e; font-family: 'Courier New', Courier, monospace;">name</code> и <code style="background-color: #f1f5f9; padding: 2px 6px; border-radius: 4px; color: #c7254e; font-family: 'Courier New', Courier, monospace;">age</code>
    </li>
    <li style="margin-bottom: 10px; padding-left: 24px; position: relative;">
      <span style="position: absolute; left: 0; color: #42b883; font-weight: bold;">✓</span>
      В шаблоне выводится <code style="background-color: #f1f5f9; padding: 2px 6px; border-radius: 4px; color: #c7254e; font-family: 'Courier New', Courier, monospace;">user.name</code>, <code style="background-color: #f1f5f9; padding: 2px 6px; border-radius: 4px; color: #c7254e; font-family: 'Courier New', Courier, monospace;">user.age</code> и <code style="background-color: #f1f5f9; padding: 2px 6px; border-radius: 4px; color: #c7254e; font-family: 'Courier New', Courier, monospace;">user.email</code> (которого изначально нет)
    </li>
    <li style="margin-bottom: 10px; padding-left: 24px; position: relative;">
      <span style="position: absolute; left: 0; color: #42b883; font-weight: bold;">✓</span>
      По клику на кнопку:
      <ul style="list-style-type: circle; padding-left: 20px; margin-top: 8px; color: #555555;">
        <li style="margin-bottom: 6px;">Меняется <code style="background-color: #f1f5f9; padding: 2px 6px; border-radius: 4px; color: #c7254e; font-family: 'Courier New', Courier, monospace;">user.age</code> на новое значение</li>
        <li style="margin-bottom: 6px;">Добавляется новое свойство <code style="background-color: #f1f5f9; padding: 2px 6px; border-radius: 4px; color: #c7254e; font-family: 'Courier New', Courier, monospace;">user.email = 'test@mail.com'</code></li>
        <li style="margin-bottom: 6px;">Удаляется свойство <code style="background-color: #f1f5f9; padding: 2px 6px; border-radius: 4px; color: #c7254e; font-family: 'Courier New', Courier, monospace;">user.name</code> через <code style="background-color: #f1f5f9; padding: 2px 6px; border-radius: 4px; color: #c7254e; font-family: 'Courier New', Courier, monospace;">delete</code></li>
      </ul>
    </li>
  </ul>

  <h3 style="color: #35495e; margin-top: 28px; margin-bottom: 12px; font-size: 18px;">
    Вопросы для самопроверки <span style="font-weight: normal; font-size: 0.85em; color: #666666;">(ответь письменно):</span>
  </h3>

  <ol style="padding-left: 20px; color: #444444; margin-bottom: 0;">
    <li style="margin-bottom: 12px;">Какие из этих трех операций вызовут перерисовку экрана? Почему?</li>
    <li style="margin-bottom: 0;">Как бы ты решил проблему, если бы использовал Vue 2 вместо Vue 3?</li>
  </ol>
  </div>
  <div class="container">
    <p>{{ user.name }}</p>
    <p>{{ user.age }}</p>
    <p>{{ user.email }}</p>

    <button @click="randomBehavior">Click</button>
  </div>
</template>

<style lang="scss" scoped>

</style>