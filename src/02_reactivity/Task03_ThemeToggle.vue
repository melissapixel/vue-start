<script setup>
  import { reactive, toRef } from 'vue'
  import ThemeToggle from './components/ThemeToggle.vue';

  const appSetting = reactive({ theme: 'light', language: 'ru', notifications: true, fontSize: 14 })

  const theme = toRef(appSetting, 'theme')
</script>

<template>
  <div class="container">
        <h2 style="color: #2c3e50; border-bottom: 3px solid #9b59b6; padding-bottom: 10px; margin-top: 0;">
            📋 Задание 3. "Переключатель темы"
        </h2>
        
        <div style="background-color: #e8f4f8; padding: 15px; border-left: 4px solid #9b59b6; margin: 20px 0; border-radius: 4px;">
            <strong style="color: #2c3e50;">Контекст:</strong> У нас есть глобальный реактивный объект <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">appSettings</code>:
            <pre style="background-color: #f4f4f4; padding: 10px; border-radius: 4px; margin: 10px 0; overflow-x: auto; font-family: 'Courier New', monospace; font-size: 14px;">{ theme: 'light', language: 'ru', notifications: true, fontSize: 14 }</pre>
            Он живёт в корневом компоненте <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">App.vue</code>. Нам нужно передать <strong>только настройку темы</strong> (<code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">theme</code>) в дочерний компонент <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">ThemeToggle.vue</code>, чтобы там был переключатель (кнопка "светлая/тёмная").
        </div>

        <div style="background-color: #fff3cd; padding: 15px; border-left: 4px solid #ffc107; margin: 20px 0; border-radius: 4px;">
            <strong style="color: #856404;">Проблема:</strong> Мы НЕ хотим передавать весь <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">appSettings</code> — это плохая практика, дочерний компонент не должен знать о лишних данных. Но нам нужна <strong>двусторонняя связь</strong>: когда юзер жмёт кнопку в <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">ThemeToggle</code>, должен меняться <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">theme</code> в родителе.
        </div>

        <div style="margin: 20px 0;">
            <strong style="color: #2c3e50; font-size: 18px;">Твоё ТЗ:</strong>
            <ol style="margin: 15px 0; padding-left: 25px;">
                <li style="margin-bottom: 10px;">В <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">App.vue</code> создай <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">reactive</code> объект <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">appSettings</code>.</li>
                <li style="margin-bottom: 10px;">С помощью утилиты выхвати <strong>только</strong> свойство <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">theme</code> из него, превратив в <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">ref</code>.</li>
                <li style="margin-bottom: 10px;">Передай этот <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">ref</code> в <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">ThemeToggle</code> через <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">v-model</code>.</li>
                <li style="margin-bottom: 10px;">В <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">ThemeToggle</code> сделай кнопку, которая переключает тему между <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">'light'</code> и <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">'dark'</code>.</li>
                <li style="margin-bottom: 10px;">Убедись, что изменение в дочернем компоненте отражается на <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">appSettings.theme</code> в родителе (выведи его в шаблон для проверки).</li>
            </ol>
        </div>

        <div style="background-color: #d4edda; padding: 15px; border-left: 4px solid #28a745; margin: 20px 0; border-radius: 4px;">
            <strong style="color: #155724;">На что обратить внимание:</strong> тут нужна другая утилита, не та, что в первом задании. Подумай, почему.
        </div>
  </div>
  <div class="container">
    <ThemeToggle v-model:theme="theme"/>
    <p>Theme now: {{ theme }}</p>
  </div>
</template>

<style lang="scss" scoped>

</style>