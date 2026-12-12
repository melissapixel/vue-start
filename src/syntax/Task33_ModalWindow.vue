<script setup>
  import { ref } from 'vue'

  import ModalWindow from '@/components/ModalWindow.vue';

  const isModalOpen = ref(false)
</script>

<template>
  <div class="container">
    <h3>🎯 Задание 33: Модальное окно (ребенок просит родителя что-то сделать)</h3>
    
    <div class="context">
      <h4>Контекст:</h4>
      <p>Делаем компонент <code>Modal.vue</code>. Это окошко, которое появляется на экране. Но решает, показывать его или нет, только родитель. Ребенок может только попросить себя закрыть.</p>
    </div>

    <div class="requirements">
      <h4>Что нужно сделать:</h4>
      <ul>
        <li>В родителе создай <code>ref isModalOpen = false</code></li>
        <li>Передай его в <code>Modal</code> через props (назови проп <code>isOpen</code>)</li>
        <li>В ребенке, если <code>isOpen === true</code> — покажи окно с текстом и кнопкой «Закрыть». Если <code>false</code> — ничего не показывай (используй <code>v-if</code>)</li>
        <li>При клике на «Закрыть» ребенок отправляет событие <code>close</code></li>
        <li>В родителе слушай <code>close</code> и ставь <code>isModalOpen = false</code></li>
        <li>Добавь в родителя еще одну кнопку «Открыть окно», которая ставит <code>isModalOpen = true</code></li>
      </ul>
    </div>

    <div class="goal">
      <h4>Цель:</h4>
      <p>Понять, что ребенок через <code>emit</code> может просить родителя выполнить действие (закрыть себя). Ребенок не меняет <code>isOpen</code> сам — он только сообщает: "Пользователь хочет меня закрыть!"</p>
    </div>
  </div>
  <div class="container">
    <ModalWindow :isOpen="isModalOpen" @toClose="isModalOpen = false"/>
    <button @click="isModalOpen = true">Open Modal</button>
  </div>
</template>

<style scoped>

</style>