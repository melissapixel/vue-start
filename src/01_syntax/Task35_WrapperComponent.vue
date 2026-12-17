<script setup>
  import WrapperComponent from '../components/WrapperComponent.vue';
</script>

<template>
  <div class="container">
    <div style="background: #f0fdf4; border-left: 4px solid #10b981; padding: 20px 24px; border-radius: 8px; margin-bottom: 30px;">

    <h2 style="color: #065f46; margin-top: 0; font-size: 22px;">🎯 Задание 3: Компонент-обертка (проксирование событий)</h2>

    <p style="margin: 12px 0;"><strong style="color: #065f46;">Суть:</strong> Очень частая задача в реальных проектах. Ты берешь обычный HTML-элемент (например, <code style="background: #d1fae5; padding: 2px 6px; border-radius: 4px; color: #065f46;">&lt;button&gt;</code>) и оборачиваешь его в свой компонент, чтобы добавить стили, иконки или логику. Но <strong>нативные события (click, focus и т.д.) должны проходить сквозь твой компонент</strong>, как будто его нет.</p>

    <p style="margin: 12px 0;"><strong style="color: #065f46;">Контекст:</strong> Делаем компонент <code style="background: #d1fae5; padding: 2px 6px; border-radius: 4px; color: #065f46;">FancyButton.vue</code>. Это красивая кнопка с иконкой ✨ и градиентом. Но она должна вести себя как обычная кнопка — при клике родитель должен получать событие <code style="background: #d1fae5; padding: 2px 6px; border-radius: 4px; color: #065f46;">click</code>.</p>

    <p style="margin: 12px 0; font-weight: 600; color: #065f46;">Что нужно сделать:</p>
    <ol style="margin: 8px 0; padding-left: 24px;">
    <li style="margin: 6px 0;">В ребенке <code style="background: #d1fae5; padding: 2px 6px; border-radius: 4px; color: #065f46;">FancyButton.vue</code> сделай кнопку с иконкой ✨ и текстом из props <code style="background: #d1fae5; padding: 2px 6px; border-radius: 4px; color: #065f46;">label</code></li>
    <li style="margin: 6px 0;">При клике на кнопку отправляй событие <code style="background: #d1fae5; padding: 2px 6px; border-radius: 4px; color: #065f46;">click</code> (без данных, просто факт клика)</li>
    <li style="margin: 6px 0;">В родителе используй <code style="background: #d1fae5; padding: 2px 6px; border-radius: 4px; color: #065f46;">&lt;FancyButton label="Нажми меня" @click="handleClick" /&gt;</code></li>
    <li style="margin: 6px 0;">При клике выводи в консоль "Красивая кнопка нажата!"</li>
    </ol>

    <p style="margin: 16px 0; padding: 12px; background: #bbf7d0; border-radius: 6px; font-size: 14px;"><strong>🎁 Бонус (если хочешь усложнить):</strong> Сделай так, чтобы <code style="background: #86efac; padding: 2px 6px; border-radius: 4px;">FancyButton</code> принимал еще проп <code style="background: #86efac; padding: 2px 6px; border-radius: 4px;">disabled</code>. Если <code style="background: #86efac; padding: 2px 6px; border-radius: 4px;">disabled === true</code>, кнопка не должна отправлять <code style="background: #86efac; padding: 2px 6px; border-radius: 4px;">click</code> и должна выглядеть "серой".</p>

    <p style="margin: 16px 0 0 0; padding: 12px; background: #a7f3d0; border-radius: 6px; font-size: 14px;"><strong>💡 Цель:</strong> Понять паттерн <strong>wrapper-компонента</strong>. Это основа всех UI-библиотек (Element Plus, Vuetify и т.д.). Внутри — нативный элемент, снаружи — кастомный компонент, который проксирует события.</p>

    </div>
  </div>
  <div class="container">
    <WrapperComponent @click="console.log('click to button')"/>
  </div>
</template>

<style scoped>

</style>