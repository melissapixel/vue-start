<script setup>
  import { reactive, toRefs } from 'vue'
  import FormField from './components/FormField.vue';

  const nameDefault = 'Mel'
  const emailDefault = 'melpixel@mail.ru'
  const ageDefault = 20
  const cityDefault = 'Spb'

  const user = reactive({
    name: nameDefault,
    email: emailDefault,
    age: ageDefault,
    city: cityDefault
  })

  function resetToDefault() {
    user.name = nameDefault
    user.email = emailDefault
    user.age = ageDefault
    user.city = cityDefault
  }

  const { name, email, age, city } = toRefs(user)
</script>

<template>
  <div class="container">
        <h2 style="color: #2c3e50; border-bottom: 3px solid #3498db; padding-bottom: 10px; margin-top: 0;">
            📋 Задание 2. "Форма редактирования профиля"
        </h2>
        
        <div style="background-color: #e8f4f8; padding: 15px; border-left: 4px solid #3498db; margin: 20px 0; border-radius: 4px;">
            <strong style="color: #2c3e50;">Контекст:</strong> У нас есть компонент <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">UserProfile.vue</code>, внутри которого хранится реактивный объект пользователя:
            <pre style="background-color: #f4f4f4; padding: 10px; border-radius: 4px; margin: 10px 0; overflow-x: auto; font-family: 'Courier New', monospace; font-size: 14px;">{ name: 'Иван', email: 'ivan@mail.ru', age: 28, city: 'Москва' }</pre>
            Мы хотим вынести каждое поле формы в отдельный дочерний компонент <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">FormField.vue</code>, чтобы переиспользовать его. То есть в родителе будет 4 <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">FormField</code>, каждый отвечает за своё поле.
        </div>

        <div style="background-color: #fff3cd; padding: 15px; border-left: 4px solid #ffc107; margin: 20px 0; border-radius: 4px;">
            <strong style="color: #856404;">Проблема:</strong> Если просто сделать <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">const { name, email, age, city } = user</code>, реактивность сломается, и изменения в дочерних компонентах не будут обновлять родителя.
        </div>

        <div style="margin: 20px 0;">
            <strong style="color: #2c3e50; font-size: 18px;">Твоё ТЗ:</strong>
            <ol style="margin: 15px 0; padding-left: 25px;">
                <li style="margin-bottom: 10px;">В родителе (<code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">UserProfile.vue</code>) создай <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">reactive</code> объект с данными пользователя.</li>
                <li style="margin-bottom: 10px;">С помощью <strong>одной</strong> утилиты из пройденных безопасно деструктуризируй его на 4 переменные.</li>
                <li style="margin-bottom: 10px;">Передай каждую переменную в <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">FormField</code> через <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">v-model</code>, чтобы при изменении в дочернем компоненте данные в родителе тоже обновлялись.</li>
                <li style="margin-bottom: 10px;">Сделай кнопку "Сбросить", которая возвращает все поля к исходным значениям — и проверь, что реактивность работает (форма обновляется).</li>
            </ol>
        </div>

        <div style="background-color: #d4edda; padding: 15px; border-left: 4px solid #28a745; margin: 20px 0; border-radius: 4px;">
            <strong style="color: #155724;">На что обратить внимание:</strong> подумай, какая именно утилита тут нужна и почему.
        </div>
  </div>
  <div class="container">
    <FormField v-model:field="name"/>
    <FormField v-model:field="email"/>
    <FormField v-model:field="age"/>
    <FormField v-model:field="city"/>

    <button @click="resetToDefault">Reset</button>
  </div>
</template>

<style lang="scss" scoped>

</style>