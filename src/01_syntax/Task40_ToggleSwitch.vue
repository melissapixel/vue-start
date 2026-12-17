<script setup>
  import { ref } from 'vue'

  import ToggleSwitch from '@/components/ToggleSwitch.vue';

  const isSwitch = ref(true)
</script>

<template>
  <div class="container">
    <div style="margin-bottom: 40px; border-left: 4px solid #10b981; padding-left: 20px;">
      <h2 style="margin: 0 0 12px 0; color: #10b981; font-size: 22px;">
        🎯 Задание 40: "Красивый переключатель"
      </h2>
      <p style="margin: 0 0 12px 0; font-size: 16px;">
        Создай компонент <code style="background: #f3f4f6; padding: 2px 6px; border-radius: 4px; font-family: monospace;">&lt;ToggleSwitch&gt;</code> — аналог чекбокса, но красивый.
      </p>

      <div style="background: #f9fafb; border-radius: 8px; padding: 14px 18px; margin: 14px 0;">
        <p style="margin: 0 0 8px 0; font-weight: 600; color: #374151;">Внутри компонента:</p>
        <ul style="margin: 0; padding-left: 20px;">
          <li>Принимает проп <code style="background: #e5e7eb; padding: 1px 5px; border-radius: 3px; font-family: monospace;">modelValue</code> (boolean)</li>
          <li>Отрисовывает <code style="background: #e5e7eb; padding: 1px 5px; border-radius: 3px; font-family: monospace;">&lt;div&gt;</code>, который выглядит как переключатель (круглый ползунок на дорожке)</li>
          <li>При клике переключает состояние и эмитит <code style="background: #e5e7eb; padding: 1px 5px; border-radius: 3px; font-family: monospace;">update:modelValue</code> с <strong>противоположным</strong> значением</li>
          <li>Когда <code style="font-family: monospace;">true</code> — фон зелёный, кружок справа. Когда <code style="font-family: monospace;">false</code> — серый, кружок слева</li>
        </ul>
      </div>

      <p style="margin: 12px 0 6px 0; font-weight: 600;">В родителе:</p>
      <pre style="background: #1f2937; color: #e5e7eb; padding: 14px; border-radius: 8px; overflow-x: auto; font-family: 'Courier New', monospace; font-size: 14px; margin: 0 0 14px 0;"><code>&lt;ToggleSwitch v-model="isDarkMode" /&gt;
  &lt;p&gt;Тёмная тема: { isDarkMode }&lt;/p&gt;</code></pre>

      <div style="background: #eff6ff; border-radius: 8px; padding: 12px 16px; margin: 14px 0;">
        <p style="margin: 0;"><strong>Что увидишь:</strong> Кликаешь — переключатель плавно переезжает, цвет меняется, переменная <code style="font-family: monospace;">isDarkMode</code> обновляется.</p>
      </div>

      <div style="background: #fef3c7; border-radius: 8px; padding: 12px 16px; margin: 14px 0;">
        <p style="margin: 0;">💡 <strong>Чему научишься:</strong> <code style="font-family: monospace;">v-model</code> работает не только со строками. С boolean — тоже. И ты можешь делать кастомные красивые элементы, которые ведут себя как стандартные.</p>
      </div>
    </div>
  </div>
  <div class="container">
    <ToggleSwitch v-model="isSwitch"/>
  </div>
</template>

<style lang="scss" scoped>

</style>