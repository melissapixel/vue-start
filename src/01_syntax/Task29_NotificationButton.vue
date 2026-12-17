<script setup>
  import { ref } from 'vue'
  import NotificationButton from '../components/NotificationButton.vue';

  const isShowNotification = ref(false)

  function show_notification() {
    isShowNotification.value = true;
  }
</script>

<template>
  <div class="container">
      <h2>🎯 Задание 29: Базовый emit (без данных)</h2>

      <div class="context">
        <h3>📖 Контекст</h3>
        <p>
          У тебя есть компонент <code>NotificationButton.vue</code>. 
          Когда пользователь нажимает кнопку, ребенок должен 
          «сообщить» родителю: <strong>«Покажи уведомление!»</strong>
        </p>
      </div>

      <div class="steps">
        <h3>✅ Что нужно сделать</h3>
        <ol>
          <li>Создай ребенка <code>NotificationButton.vue</code> с кнопкой.</li>
          <li>
            Когда кликают на кнопку, ребенок отправляет событие 
            <code>show-notification</code>.
          </li>
          <li>
            Создай родителя, который слушает это событие и выводит в консоль: 
            <code>«Уведомление показано!»</code>.
          </li>
        </ol>
      </div>

      <div class="goal">
        <h3>🎯 Цель</h3>
        <p>
          Понять базовую механику: ребенок <em>«кричит»</em>, 
          родитель <em>«слышит»</em>.
        </p>
      </div>
  </div>
  <div class="container">
    <NotificationButton @show-notification="show_notification"/>

    <div class="notification" v-if="isShowNotification">
      <p>It is Notification</p>
    </div>

  </div>
</template>

<style scoped>

</style>