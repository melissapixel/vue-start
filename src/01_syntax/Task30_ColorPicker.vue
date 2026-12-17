<script setup>
  import { ref } from 'vue'

  import ColorPicker from '@/components/ColorPicker.vue'
  import ColorPreview from '@/components/ColorPreview.vue';

  const currentColor = ref("")

  function printColor(color) {
    currentColor.value = color
  }
</script>

<template>
  <div class="container">
    <h2>Задание 30: Emit с данными</h2>

    <h3>Контекст:</h3>
    <p>
      У тебя есть компонент <code>ColorPicker.vue</code>. Внутри три кнопки: красная, зеленая, синяя. 
      Когда пользователь нажимает кнопку, ребенок должен "сообщить" родителю, какой цвет выбран.
    </p>

    <h3>Что нужно сделать:</h3>
    <ul>
      <li>Создай ребенка <code>ColorPicker.vue</code> с тремя кнопками</li>
      <li>При клике на кнопку ребенок отправляет событие <code>color-selected</code> с данными (например, <code>'red'</code>, <code>'green'</code>, <code>'blue'</code>)</li>
      <li>Создай родителя, который слушает это событие и меняет цвет фона страницы на выбранный цвет</li>
    </ul>

    <h3>Цель:</h3>
    <p>Понять, как передавать данные вместе с событием.</p>
  </div>
  <div class="container">
    <ColorPicker @color-selected="printColor"/>
    <ColorPreview :color="currentColor"/>
  </div>
</template>

<style scoped>

</style>