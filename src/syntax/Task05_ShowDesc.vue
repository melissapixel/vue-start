<script setup>
  import { ref } from 'vue'
  const title = ref("Кроссовки Nike");
  const price = ref(5990);
  const image = ref("https://i.pinimg.com/736x/67/5e/fd/675efd99b722583b272e3fb026f60030.jpg");

  const isShown = ref(false);
</script>

<template>
  <div class="container">
    <p>
      🟢 Задание 5: Карточка товара с кнопкой "Подробнее"
      Цель: Отработать v-if, v-bind и интерполяцию.
      Что нужно сделать:
      Создай компонент. У тебя есть реактивные переменные:

          title (строка, например 'Кроссовки Nike')
          price (число, например 5990)
          image (строка с URL картинки)
          isShown (булево, по умолчанию false)

      В шаблоне:

           с названием товара.
           с картинкой (используй :src).
          с ценой (через интерполяцию, добавь знак ₽).
          Кнопка "Подробнее". При клике она переключает isShown (было false — стало true, и наоборот).
          Блок с описанием товара (придумай сам текст), который показывается только если isShown === true (используй v-if).
    </p>
  </div>
  <div class="container">
    <h3>{{ title }}</h3>
    <img :src="image" alt="Description of the image" width="600" height="400">
    <p>{{ price }} ₽</p>

    <button @click="isShown = !isShown">{{ isShown ? 'Скрыть' : 'Показать подробности' }} </button>
    <div v-if="isShown">Lorem ipsum is standard placeholder ("dummy") text used in graphic design, publishing, and web development to preview layouts and fonts before final copy is ready.</div>
  </div>
</template>

<style scoped>

</style>