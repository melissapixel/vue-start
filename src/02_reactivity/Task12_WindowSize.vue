<script setup>
  import { useWindowSize } from './composables/useWindowSize';
  const { width, height, breakpoint } = useWindowSize() 
</script>

<template>
  <div class="container">
    <h3 style="color: #6d28d9; margin-top: 0; margin-bottom: 16px; font-size: 1.25rem;">
      🎯 Задание 12: <code style="background-color: #ede9fe; color: #5b21b6; padding: 2px 6px; border-radius: 4px; font-size: 0.9em; font-family: 'Courier New', Courier, monospace;">useWindowSize</code> (DOM-события + computed)
    </h3>
    
    <p style="margin-bottom: 16px;"><strong>Суть:</strong> Композабл, который отслеживает размеры окна и предоставляет реактивные <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">width</code> и <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">height</code>, а также вычисляемый <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">breakpoint</code> (mobile/tablet/desktop).</p>
    
    <h4 style="color: #334155; margin-bottom: 8px; font-size: 1rem;">ТЗ на composable <code style="background-color: #f1f5f9; padding: 2px 4px; border-radius: 4px; font-family: monospace;">useWindowSize()</code>:</h4>
    <ul style="list-style-type: disc; padding-left: 20px; margin-bottom: 16px;">
      <li style="margin-bottom: 8px;">Возвращает:
        <ul style="list-style-type: circle; padding-left: 20px; margin-top: 4px;">
          <li><code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">width</code> — реактивный ref с шириной окна.</li>
          <li><code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">height</code> — реактивный ref с высотой окна.</li>
          <li><code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">breakpoint</code> — <strong>вычисляемое</strong> (<code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">computed</code>) значение:
            <ul style="list-style-type: square; padding-left: 20px; margin-top: 4px;">
              <li><code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">'mobile'</code> если width &lt; 768</li>
              <li><code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">'tablet'</code> если 768 &lt;= width &lt; 1024</li>
              <li><code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">'desktop'</code> если width &gt;= 1024</li>
            </ul>
          </li>
        </ul>
      </li>
      <li style="margin-bottom: 8px;">При вызове:
        <ul style="list-style-type: circle; padding-left: 20px; margin-top: 4px;">
          <li>Инициализирует <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">width</code> и <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">height</code> из <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">window.innerWidth / innerHeight</code>.</li>
          <li>Подписывается на событие <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">resize</code>.</li>
          <li>При размонтировании — отписывается.</li>
        </ul>
      </li>
      <li style="margin-bottom: 8px;"><strong>Опционально (усложнение):</strong> добавить <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">throttle</code> — обновлять не чаще, чем раз в 100 мс, чтобы не нагружать браузер при быстром ресайзе.</li>
    </ul>

    <h4 style="color: #334155; margin-bottom: 8px; font-size: 1rem;">ТЗ на компонент-родитель <code style="background-color: #f1f5f9; padding: 2px 4px; border-radius: 4px; font-family: monospace;">ParentLayout.vue</code>:</h4>
    <ul style="list-style-type: disc; padding-left: 20px; margin-bottom: 16px;">
      <li style="margin-bottom: 8px;">Использует <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">useWindowSize()</code>.</li>
      <li style="margin-bottom: 8px;">Показывает:
        <ul style="list-style-type: circle; padding-left: 20px; margin-top: 4px;">
          <li>"Размеры: { width } × { height }".</li>
          <li>"Устройство: { breakpoint }" (с эмодзи: 📱 mobile, 📟 tablet, 🖥️ desktop).</li>
        </ul>
      </li>
      <li style="margin-bottom: 8px;">Меняет цвет фона в зависимости от <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">breakpoint</code> (через динамический класс или стиль).</li>
    </ul>

    <div style="background-color: #f5f3ff; border-left: 4px solid #8b5cf6; padding: 16px; border-radius: 0 8px 8px 0; margin-top: 16px;">
      <strong style="color: #5b21b6;">💡 Подсказка от сеньора:</strong>
      <ul style="color: #4c1d95; margin-top: 8px; margin-bottom: 0; padding-left: 20px;">
        <li style="margin-bottom: 4px;"><code style="background-color: #ede9fe; padding: 1px 3px; border-radius: 3px; font-family: monospace;">computed</code> автоматически пересчитается, когда изменится <code style="background-color: #ede9fe; padding: 1px 3px; border-radius: 3px; font-family: monospace;">width</code> — магия реактивности!</li>
        <li style="margin-bottom: 4px;">Для throttle можно использовать простую реализацию: хранить <code style="background-color: #ede9fe; padding: 1px 3px; border-radius: 3px; font-family: monospace;">lastCallTime</code> и проверять, прошло ли достаточно времени.</li>
        <li>SSR-безопасность: если будешь делать на Nuxt, оберни доступ к <code style="background-color: #ede9fe; padding: 1px 3px; border-radius: 3px; font-family: monospace;">window</code> в проверку <code style="background-color: #ede9fe; padding: 1px 3px; border-radius: 3px; font-family: monospace;">typeof window !== 'undefined'</code>. Для обычного Vue пока можно не париться.</li>
      </ul>
    </div>
  </div>
  <div class="container">
    <h3>{{ breakpoint }}</h3>
    <p>height: {{ height }}</p>
    <p>width: {{ width }}</p>
  </div>
</template>

<style lang="scss" scoped>

</style>