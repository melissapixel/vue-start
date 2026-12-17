<script setup>
  import { ref } from 'vue'

  import StarRating from '@/components/StarRating.vue';

  const rating = ref(0);

  function rate(rateNum) {
    rating.value = Number(rateNum)
  }
</script>

<template>
  <div class="container">
    <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; background-color: #f9f9f9; border-radius: 8px;">
      
      <h2 style="color: #2c3e50; border-bottom: 3px solid #3498db; padding-bottom: 10px; margin-top: 0;">
        🎯 Задание 34: Рейтинг звездами (передача выбора пользователя)
      </h2>

      <h4 style="color: #34495e; margin-top: 25px; margin-bottom: 10px;">
        Контекст:
      </h4>
      <p style="color: #555; line-height: 1.6; margin-bottom: 20px;">
        Делаем компонент <code style="background-color: #e8e8e8; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">StarRating.vue</code>. Это 5 звездочек. Пользователь кликает на звезду — ставит оценку. Но ребенок <strong>не хранит</strong> оценку. Он только показывает текущую и сообщает родителю, какую звезду выбрал пользователь.
      </p>

      <h4 style="color: #34495e; margin-top: 25px; margin-bottom: 10px;">
        Что нужно сделать:
      </h4>
      <ol style="color: #555; line-height: 1.8; padding-left: 25px; margin-bottom: 20px;">
        <li style="margin-bottom: 12px;">
          В родителе создай <code style="background-color: #e8e8e8; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">ref rating = 0</code>
        </li>
        <li style="margin-bottom: 12px;">
          Передай его в <code style="background-color: #e8e8e8; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">StarRating</code> через <strong>props</strong> (назови проп <code style="background-color: #e8e8e8; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">currentRating</code>)
        </li>
        <li style="margin-bottom: 12px;">
          В ребенке отрисуй 5 звезд (можно просто эмодзи ⭐ или текст "★"). Те звезды, номер которых <code style="background-color: #e8e8e8; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">≤ currentRating</code>, должны быть "заполненными" (яркими), остальные — "пустыми" (бледными)
        </li>
        <li style="margin-bottom: 12px;">
          При клике на звезду с номером N — ребенок отправляет событие <code style="background-color: #e8e8e8; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">rate</code> с числом N
        </li>
        <li style="margin-bottom: 12px;">
          В родителе слушай <code style="background-color: #e8e8e8; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">rate</code> и обновляй <code style="background-color: #e8e8e8; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">rating</code>
        </li>
        <li style="margin-bottom: 12px;">
          Выведи в родителе текст: <strong>"Ваша оценка: X"</strong>
        </li>
      </ol>

      <div style="background-color: #e8f4f8; border-left: 4px solid #3498db; padding: 15px; margin-top: 25px; border-radius: 4px;">
        <h4 style="color: #2c3e50; margin-top: 0; margin-bottom: 10px;">
          💡 Цель:
        </h4>
        <p style="color: #555; line-height: 1.6; margin: 0;">
          Понять, как ребенок получает данные через <strong>props</strong>, рендерит UI на их основе, а через <strong>emit</strong> отдает выбор пользователя родителю.
        </p>
      </div>

    </div>
  </div>
  <div class="container">
    <h4>Оцените товар</h4>
    <StarRating @rate="rate"/>

    <p>Ваша оценка: {{ rating }}</p>
  </div>
</template>

<style scoped>

</style>