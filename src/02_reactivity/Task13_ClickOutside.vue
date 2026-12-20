<script setup>
  import { ref, watch } from 'vue'
  
  import { useClickOutside } from './composables/useClickOutside';

  const IsOpenMenu = ref(false)
  const menu = ref(null)

  const handleClose = () => {
    IsOpenMenu.value = false;
  };

  useClickOutside(menu, handleClose )
</script>

<template>
  <div class="container">
    <h2 style="color: #6366f1; margin-top: 0; font-size: 24px; border-bottom: 2px solid #eef2ff; padding-bottom: 12px;">
      🎯 Задание 13: <code style="background: #eef2ff; padding: 2px 8px; border-radius: 4px; font-family: 'Courier New', monospace;">useClickOutside</code>
    </h2>

    <h3 style="color: #475569; font-size: 18px; margin-top: 24px;">Суть:</h3>
    <p style="margin: 8px 0;">Композабл, который отслеживает клик <strong>вне</strong> определённого DOM-элемента. Классический паттерн для dropdown-меню, модалок, popover'ов.</p>

    <h3 style="color: #475569; font-size: 18px; margin-top: 24px;">ТЗ на composable <code style="background: #f1f5f9; padding: 2px 8px; border-radius: 4px; font-family: 'Courier New', monospace;">useClickOutside(targetRef, callback)</code>:</h3>
    <ul style="padding-left: 20px; margin: 12px 0;">
      <li style="margin-bottom: 8px;"><strong>Принимает:</strong>
        <ul style="padding-left: 20px; margin-top: 6px;">
          <li><code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">targetRef</code> — template ref на DOM-элемент (например, <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">const dropdownRef = ref(null)</code>)</li>
          <li><code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">callback</code> — функция, которая вызовется при клике вне элемента</li>
        </ul>
      </li>
      <li style="margin-bottom: 8px;"><strong>При вызове:</strong>
        <ul style="padding-left: 20px; margin-top: 6px;">
          <li>Подписывается на событие <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">click</code> на <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">document</code></li>
          <li>При клике проверяет: был ли клик вне <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">targetRef.value</code></li>
          <li>Если вне — вызывает <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">callback</code></li>
        </ul>
      </li>
      <li style="margin-bottom: 8px;">При размонтировании — <strong>отписывается</strong> от события</li>
      <li style="margin-bottom: 8px;"><strong>Важно:</strong> проверять, что <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">targetRef.value</code> существует (может быть <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">null</code>, если элемент ещё не отрендерился)</li>
    </ul>

    <h3 style="color: #475569; font-size: 18px; margin-top: 24px;">ТЗ на компонент-родитель <code style="background: #f1f5f9; padding: 2px 8px; border-radius: 4px; font-family: 'Courier New', monospace;">ParentDropdown.vue</code>:</h3>
    <ul style="padding-left: 20px; margin: 12px 0;">
      <li style="margin-bottom: 8px;">Имеет <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">ref</code> для контейнера dropdown: <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">const dropdownRef = ref(null)</code></li>
      <li style="margin-bottom: 8px;">Использует <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">useClickOutside(dropdownRef, () =&gt; isOpen.value = false)</code></li>
      <li style="margin-bottom: 8px;">В шаблоне:
        <ul style="padding-left: 20px; margin-top: 6px;">
          <li>Кнопка, которая переключает <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">isOpen</code></li>
          <li><code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">&lt;div ref="dropdownRef" v-if="isOpen"&gt;...&lt;/div&gt;</code> — выпадающее меню</li>
          <li>При клике вне меню — оно закрывается</li>
        </ul>
      </li>
    </ul>

    <div style="background: #fef3c7; border-left: 4px solid #f59e0b; padding: 16px 20px; border-radius: 6px; margin-top: 24px;">
      <strong style="color: #92400e;">💡 Подсказка:</strong>
      <ul style="padding-left: 20px; margin: 8px 0 0 0; color: #78350f;">
        <li>Проверка "вне элемента": <code style="background: #fde68a; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">!targetRef.value.contains(event.target)</code></li>
        <li>Не забудь: <code style="background: #fde68a; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">targetRef.value</code> может быть <code style="background: #fde68a; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">null</code> на момент первого рендера, проверяй это.</li>
        <li>Можно добавить опциональный параметр <code style="background: #fde68a; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">excludeRefs</code> — массив ref'ов, которые тоже считаются "внутри" (например, кнопка открытия).</li>
      </ul>
    </div>
  </div>
  <div class="container">

    <button @click.stop="IsOpenMenu = !IsOpenMenu">Open Menu</button>
    <ul class="menu" v-if="IsOpenMenu" ref="menu">
      <li>📄 Профиль</li>
      <li>⚙️ Настройки</li>
      <li>🚪 Выйти</li>
    </ul>

  </div>
</template>

<style lang="scss" scoped>

</style>