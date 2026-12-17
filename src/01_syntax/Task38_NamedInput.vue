<script setup>
  import { ref } from 'vue'

  import NamedInput from '@/components/NamedInput.vue'

  const title = ref("")
</script>

<template>
  <div class="container">
    <div style="background: #f8fafc; border-left: 4px solid #f59e0b; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
      <h2 style="font-size: 20px; margin: 0 0 12px 0; color: #92400e;">
        🎯 Задание 38: "Кастомное имя" (v-model:xxx)
      </h2>
      <p style="margin: 0 0 12px 0;"><strong>Создай компонент</strong> <code style="background: #fef3c7; padding: 2px 6px; border-radius: 4px; font-size: 14px;">&lt;NamedInput&gt;</code></p>

      <p style="margin: 0 0 8px 0;"><strong>Внутри компонента:</strong></p>
      <ul style="margin: 0 0 12px 20px; padding: 0;">
        <li>Принимает проп <code style="background: #fef3c7; padding: 2px 6px; border-radius: 4px;">title</code> (строка)</li>
        <li>Показывает <code style="background: #fef3c7; padding: 2px 6px; border-radius: 4px;">&lt;input :value="title"&gt;</code></li>
        <li>При вводе эмитит событие <code style="background: #fef3c7; padding: 2px 6px; border-radius: 4px;">update:title</code> с новым значением</li>
      </ul>

      <p style="margin: 0 0 8px 0;"><strong>В родителе:</strong></p>
      <ul style="margin: 0 0 12px 20px; padding: 0;">
        <li>Переменная <code style="background: #fef3c7; padding: 2px 6px; border-radius: 4px;">myTitle</code> (строка "Заголовок")</li>
        <li>Использует компонент так: <code style="background: #fef3c7; padding: 2px 6px; border-radius: 4px;">v-model:title="myTitle"</code></li>
        <li>Под компонентом показывает: <code style="background: #fef3c7; padding: 2px 6px; border-radius: 4px;">Заголовок: { myTitle }</code></li>
      </ul>

      <div style="background: #fef3c7; padding: 10px 14px; border-radius: 6px; margin-top: 12px; font-size: 14px;">
        ✅ <strong>Проверка:</strong> Печатаешь → переменная обновляется.
      </div>
    </div>
  </div>
  <div class="container">
    <NamedInput v-model:title="title"/>
    <p>{{ title }}</p>
  </div>
</template>

<style lang="scss" scoped>

</style>