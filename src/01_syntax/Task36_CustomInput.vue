<script setup>
  import { ref } from 'vue'

  import CustomInput from '@/components/CustomInput.vue'
  
  const inputValue = ref("Ref")
</script>

<template>
  <div class="container">
    <div style="background: #f8fafc; border-left: 4px solid #3b82f6; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
      <h2 style="font-size: 20px; margin: 0 0 12px 0; color: #1e40af;">
        🎯 Задание 36: "Вручную" (без v-model)
      </h2>
      <p style="margin: 0 0 12px 0;"><strong>Создай компонент</strong> <code style="background: #e0e7ff; padding: 2px 6px; border-radius: 4px; font-size: 14px;">&lt;CustomInput&gt;</code></p>

      <p style="margin: 0 0 8px 0;"><strong>Внутри компонента:</strong></p>
      <ul style="margin: 0 0 12px 20px; padding: 0;">
        <li>Принимает проп <code style="background: #e0e7ff; padding: 2px 6px; border-radius: 4px;">text</code> (строка)</li>
        <li>Показывает <code style="background: #e0e7ff; padding: 2px 6px; border-radius: 4px;">&lt;input :value="text"&gt;</code></li>
        <li>При вводе эмитит событие <code style="background: #e0e7ff; padding: 2px 6px; border-radius: 4px;">textChanged</code> с новым значением</li>
      </ul>

      <p style="margin: 0 0 8px 0;"><strong>В родителе:</strong></p>
      <ul style="margin: 0 0 12px 20px; padding: 0;">
        <li>Переменная <code style="background: #e0e7ff; padding: 2px 6px; border-radius: 4px;">myText</code> (строка "Привет")</li>
        <li>Использует компонент так: <code style="background: #e0e7ff; padding: 2px 6px; border-radius: 4px;">:text="myText" @textChanged="myText = $event"</code></li>
        <li>Под компонентом показывает: <code style="background: #e0e7ff; padding: 2px 6px; border-radius: 4px;">Текст: { myText }</code></li>
      </ul>

      <div style="background: #dbeafe; padding: 10px 14px; border-radius: 6px; margin-top: 12px; font-size: 14px;">
        ✅ <strong>Проверка:</strong> Печатаешь в инпут → текст под компонентом меняется.
      </div>
    </div>
  </div>
  <div class="container">

    <CustomInput :text="inputValue" @textChanged="inputValue = $event"/>
    <p>Text: {{ inputValue }}</p>
  </div>
</template>

<style scoped>

</style>