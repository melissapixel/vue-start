<script setup>
  import { ref } from 'vue'
  
  import Counter from '@/components/Counter.vue';

  let count = ref(0)

  function increment() {
    count.value++
  }
  function descrement() {
    count.value--
  }
</script>

<template>
  <div class="container">
    <h2 style="color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 10px;">
        🎯 Задание 32: Счетчик (база связки)
    </h2>

    <div style="background-color: #f8f9fa; padding: 15px; border-left: 4px solid #3498db; margin: 20px 0;">
        <p style="margin: 0;"><strong>Контекст:</strong> Делаем компонент <code style="background-color: #e9ecef; padding: 2px 6px; border-radius: 3px;">Counter.vue</code>. Он показывает число и имеет две кнопки: «+» и «−». Но! Сам ребенок <strong>не хранит</strong> число. Число хранит родитель.</p>
    </div>

    <h3 style="color: #2c3e50; margin-top: 25px;">Что нужно сделать:</h3>
    
    <ol style="padding-left: 20px;">
        <li style="margin-bottom: 10px;">В родителе создай <code style="background-color: #e9ecef; padding: 2px 6px; border-radius: 3px;">ref</code> с числом (например, <code style="background-color: #e9ecef; padding: 2px 6px; border-radius: 3px;">count = 0</code>)</li>
        <li style="margin-bottom: 10px;">Передай это число в <code style="background-color: #e9ecef; padding: 2px 6px; border-radius: 3px;">Counter</code> через <strong>props</strong> (назови проп <code style="background-color: #e9ecef; padding: 2px 6px; border-radius: 3px;">value</code>)</li>
        <li style="margin-bottom: 10px;">В ребенке покажи это число на экране</li>
        <li style="margin-bottom: 10px;">В ребенке сделай две кнопки: «+» и «−»</li>
        <li style="margin-bottom: 10px;">При клике на «+» ребенок отправляет событие <code style="background-color: #e9ecef; padding: 2px 6px; border-radius: 3px;">increment</code></li>
        <li style="margin-bottom: 10px;">При клике на «−» ребенок отправляет событие <code style="background-color: #e9ecef; padding: 2px 6px; border-radius: 3px;">decrement</code></li>
        <li style="margin-bottom: 10px;">В родителе слушай эти события и меняй <code style="background-color: #e9ecef; padding: 2px 6px; border-radius: 3px;">count</code> (+1 или −1)</li>
    </ol>

    <div style="background-color: #d4edda; padding: 15px; border-left: 4px solid #28a745; margin: 25px 0;">
        <p style="margin: 0;"><strong>🎯 Цель:</strong> Увидеть чистую связку: родитель дал данные через props → ребенок их показал → ребенок попросил изменить через emit → родитель сам изменил.</p>
    </div>
  </div>
  <div class="container">
    <Counter :count="count" @increment="increment" @descrement="descrement"/>
    <Counter :count="count" @increment="increment" @descrement="descrement"/>
  </div>
</template>

<style lang="scss" scoped>

</style>