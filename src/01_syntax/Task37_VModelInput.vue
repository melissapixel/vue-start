<script setup>
  import { ref } from 'vue'

  import VModelInput from '@/components/VModelInput.vue'

  const text = ref("")
</script>

<template>
  <div class="container">
    <div style="background: #f8fafc; border-left: 4px solid #10b981; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
      <h2 style="font-size: 20px; margin: 0 0 12px 0; color: #065f46;">
        🎯 Задание 37: "То же самое, но с v-model"
      </h2>
      <p style="margin: 0 0 12px 0;"><strong>Создай новый компонент</strong> <code style="background: #d1fae5; padding: 2px 6px; border-radius: 4px; font-size: 14px;">&lt;VModelInput&gt;</code></p>

      <p style="margin: 0 0 8px 0;"><strong>Внутри компонента:</strong></p>
      <ul style="margin: 0 0 12px 20px; padding: 0;">
        <li>Принимает проп <code style="background: #d1fae5; padding: 2px 6px; border-radius: 4px;">modelValue</code> (строка) — <em>обрати внимание на имя!</em></li>
        <li>Показывает <code style="background: #d1fae5; padding: 2px 6px; border-radius: 4px;">&lt;input :value="modelValue"&gt;</code></li>
        <li>При вводе эмитит событие <code style="background: #d1fae5; padding: 2px 6px; border-radius: 4px;">update:modelValue</code> — <em>и тут особое имя!</em></li>
      </ul>

      <p style="margin: 0 0 8px 0;"><strong>В родителе:</strong></p>
      <ul style="margin: 0 0 12px 20px; padding: 0;">
        <li>Переменная <code style="background: #d1fae5; padding: 2px 6px; border-radius: 4px;">myText</code> (строка "Привет")</li>
        <li>Использует компонент так: <code style="background: #d1fae5; padding: 2px 6px; border-radius: 4px;">v-model="myText"</code> — <em>одна строчка вместо двух!</em></li>
        <li>Под компонентом показывает: <code style="background: #d1fae5; padding: 2px 6px; border-radius: 4px;">Текст: { myText }</code></li>
      </ul>

      <div style="background: #d1fae5; padding: 10px 14px; border-radius: 6px; margin-top: 12px; font-size: 14px;">
        ✅ <strong>Проверка:</strong> Работает точно так же, как в задании 1. Но в родителе код короче.
      </div>
    </div>
  </div>
  <div class="container">
    <VModelInput v-model="text"/>
    <p>{{ text }}</p>
  </div>
</template>

<style lang="scss" scoped>

</style>