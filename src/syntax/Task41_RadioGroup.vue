<script setup>
  import { ref } from 'vue'

  const options = ['Красный', 'Зелёный', 'Синий']

  const currentOption = ref("")

  import RadioGroup from '@/components/RadioGroup.vue';
</script>

<template>
  <div class="container">
    <div style="margin-bottom: 40px; border-left: 4px solid #f59e0b; padding-left: 20px;">
      <h2 style="margin: 0 0 12px 0; color: #f59e0b; font-size: 22px;">
        🎯 Задание 41: "Выбор из списка"
      </h2>
      <p style="margin: 0 0 12px 0; font-size: 16px;">
        Создай компонент <code style="background: #f3f4f6; padding: 2px 6px; border-radius: 4px; font-family: monospace;">&lt;RadioGroup&gt;</code> — группа кнопок, где можно выбрать только одну.
      </p>

      <div style="background: #f9fafb; border-radius: 8px; padding: 14px 18px; margin: 14px 0;">
        <p style="margin: 0 0 8px 0; font-weight: 600; color: #374151;">Внутри компонента:</p>
        <ul style="margin: 0; padding-left: 20px;">
          <li>Принимает проп <code style="background: #e5e7eb; padding: 1px 5px; border-radius: 3px; font-family: monospace;">modelValue</code> (строка — выбранное значение)</li>
          <li>Принимает проп <code style="background: #e5e7eb; padding: 1px 5px; border-radius: 3px; font-family: monospace;">options</code> (массив строк, например <code style="font-family: monospace;">['Красный', 'Зелёный', 'Синий']</code>)</li>
          <li>Отрисовывает кнопки для каждого варианта</li>
          <li>При клике на кнопку эмитит <code style="background: #e5e7eb; padding: 1px 5px; border-radius: 3px; font-family: monospace;">update:modelValue</code> с выбранным значением</li>
          <li>Активная кнопка визуально выделена</li>
        </ul>
      </div>

      <p style="margin: 12px 0 6px 0; font-weight: 600;">В родителе:</p>
      <pre style="background: #1f2937; color: #e5e7eb; padding: 14px; border-radius: 8px; overflow-x: auto; font-family: 'Courier New', monospace; font-size: 14px; margin: 0 0 14px 0;"><code>&lt;RadioGroup v-model="color" :options="['Красный', 'Зелёный', 'Синий']" /&gt;
  &lt;p&gt;Выбран: { color }&lt;/p&gt;</code></pre>

      <div style="background: #eff6ff; border-radius: 8px; padding: 12px 16px; margin: 14px 0;">
        <p style="margin: 0;"><strong>Что увидишь:</strong> Кликаешь на "Зелёный" → он подсвечивается, другие гаснут, переменная <code style="font-family: monospace;">color</code> становится <code style="font-family: monospace;">"Зелёный"</code>.</p>
      </div>

      <div style="background: #fef3c7; border-radius: 8px; padding: 12px 16px; margin: 14px 0;">
        <p style="margin: 0;">💡 <strong>Чему научишься:</strong> <code style="font-family: monospace;">v-model</code> может хранить <strong>любое</strong> значение — не только то, что ввёл пользователь, а то, что ты сама решила эмитнуть. Это открывает двери к кастомным элементам управления.</p>
      </div>
    </div>
  </div>
  <div class="container">
    <RadioGroup :options="options" v-model:current-option="currentOption"/>
    <p>Color is {{ currentOption }}</p>
  </div>
</template>

<style scoped>

</style>