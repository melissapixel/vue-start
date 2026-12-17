<script setup>
  import { ref, watchEffect } from 'vue'

  const formData = ref({
    name: localStorage.getItem('name') ?? '',
    email: localStorage.getItem('email') ?? ''
  })

  watchEffect(() => {
    localStorage.setItem('name', formData.value.name);
    localStorage.setItem('email', formData.value.email);

    console.log(`Name: ${formData.value.name}. Email: ${formData.value.email}`)
  })

  function resetForm() {
    localStorage.removeItem('name');
    localStorage.removeItem('email');
  }

</script>

<template>
  <div class="container">
    <h2>🟢 Задание 12: «Автосохранение в localStorage» (чистый <code>watchEffect</code>)</h2>

    <h3>ТЗ:</h3>
    <ol>
      <li>Создай <code>ref</code> <code>formData</code> — объект <code>{ name: '', email: '' }</code>.</li>
      <li>Сделай два инпута, привязанных через <code>v-model</code> к <code>formData.name</code> и <code>formData.email</code>.</li>
      <li>Напиши <code>watchEffect</code>, внутри которого:
        <ol>
          <li>Логишь в консоль: «Сохраняю в localStorage...»</li>
          <li>Сохраняешь <code>formData</code> в <code>localStorage</code> (через <code>JSON.stringify</code>).</li>
        </ol>
      </li>
      <li>При загрузке компонента (в <code>onMounted</code> или прямо в начале <code>setup</code>) читай данные из <code>localStorage</code> и заполняй <code>formData</code>.</li>
    </ol>

    <h3>🎯 Результат со стороны юзера:</h3>
    <div class="result">
      <p>Пользователь печатает что-то в полях формы. В консоли видно логи «Сохраняю в localStorage...» при каждом изменении <strong>ЛЮБОГО</strong> поля. Если обновить страницу — данные остаются в полях, они восстановились из <code>localStorage</code>.</p>
    </div>

    <h3>💡 Инсайт:</h3>
    <div class="insight">
      <p>Здесь ты поймёшь, что <code>watchEffect</code> сработал <strong>СРАЗУ</strong> при старте (чтобы сохранить начальные данные) и следит за обоими полями <strong>АВТОМАТИЧЕСКИ</strong>.</p>
    </div>
  </div>
  <div class="container">
    <input type="text" id="name" name="name" placeholder="Enter your name" v-model="formData.name">
    <input type="email" id="email" name="email" placeholder="Enter your email" v-model="formData.email">

    <button @click="resetForm">Reset</button>
  </div>
</template>

<style lang="scss" scoped>

</style>