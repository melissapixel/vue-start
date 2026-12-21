<script setup>
  import AccordionItem from './components/AccordionItem.vue';
  import { useAccordion } from './composables/useAccordion.js';

  const accordionItems = [
    {
      id: 1,
      title: '🚀 Что такое Vue.js?',
      content: 'Vue.js — это прогрессивный фреймворк для создания пользовательских интерфейсов. Он прост в освоении и мощен в использовании.'
    },
    {
      id: 2,
      title: '⚡ Composition API vs Options API',
      content: 'Composition API — это новый способ организации кода в Vue 3, который позволяет лучше переиспользовать логику через composables. Options API — классический подход с опциями data, methods, computed.'
    },
    {
      id: 3,
      title: '🎯 Зачем нужны Composables?',
      content: 'Composables позволяют выносить реактивную логику из компонентов в отдельные функции. Это делает код более модульным, тестируемым и переиспользуемым.'
    },
    {
      id: 4,
      title: '🔥 Reactive vs Ref',
      content: 'ref() оборачивает примитивные значения и делает их реактивными. reactive() делает реактивным объект целиком. ref требует .value, reactive — нет.'
    },
    {
      id: 5,
      title: '💡 Lifecycle Hooks',
      content: 'onMounted — вызывается после монтирования компонента. onUnmounted — перед размонтированием. onUpdated — после обновления DOM. Используй их для подписок на события и очистки ресурсов.'
    }
  ]
  const { isOpen, toggle, openAll, closeAll } = useAccordion(accordionItems)
</script>

<template>
  <div class="container">
    <h1 style="color: #9b59b6; font-size: 28px; margin-top: 0; display: flex; align-items: center; gap: 10px;">
        🎯 Задание 16: Accordion (множественное состояние)
    </h1>
    
    <p style="font-size: 18px; font-weight: 500; margin-bottom: 20px;">
        <strong>Суть:</strong> Аккордеон — список раскрывающихся панелей. Можно открывать несколько одновременно или только одну (режим "эксклюзив").
    </p>

    <div style="background: #fff; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h3 style="color: #35495e; margin-top: 0;">Структура файлов:</h3>
        <pre style="background: #2d2d2d; color: #f8f8f2; padding: 15px; border-radius: 6px; overflow-x: auto; font-family: 'Courier New', monospace; font-size: 14px;"><code>composables/useAccordion.js
components/
  ParentAccordion.vue
  AccordionItem.vue</code></pre>
    </div>

    <div style="background: #fff; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h3 style="color: #35495e; margin-top: 0;">ТЗ на composable <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">useAccordion(options = {})</code>:</h3>
        <ul style="margin: 15px 0; padding-left: 25px;">
            <li style="margin-bottom: 10px;">Принимает <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">options: { exclusive: false }</code> — если <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">true</code>, только одна панель открыта</li>
            <li style="margin-bottom: 10px;">Хранит <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">Set</code> открытых id (или массив)</li>
            <li style="margin-bottom: 10px;">Возвращает:
                <ul style="margin-top: 10px; padding-left: 20px;">
                    <li style="margin-bottom: 8px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">openItems</code> — реактивный ref с Set/массивом открытых id</li>
                    <li style="margin-bottom: 8px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">toggle(id)</code> — переключает панель (открывает/закрывает)</li>
                    <li style="margin-bottom: 8px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">isOpen(id)</code> — функция, возвращает <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">true</code>, если панель открыта</li>
                    <li style="margin-bottom: 8px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">openAll()</code> — открывает все (если не <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">exclusive</code>)</li>
                    <li style="margin-bottom: 8px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">closeAll()</code> — закрывает все</li>
                </ul>
            </li>
            <li style="margin-bottom: 10px;">Логика <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">toggle</code>:
                <ul style="margin-top: 10px; padding-left: 20px;">
                    <li style="margin-bottom: 8px;">Если <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">exclusive</code> и панель закрыта — закрывает все остальные, открывает эту</li>
                    <li style="margin-bottom: 8px;">Если <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">exclusive</code> и панель открыта — закрывает её</li>
                    <li style="margin-bottom: 8px;">Если не <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">exclusive</code> — просто переключает</li>
                </ul>
            </li>
        </ul>
    </div>

    <div style="background: #fff; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h3 style="color: #35495e; margin-top: 0;">ТЗ на родителя <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">ParentAccordion.vue</code>:</h3>
        <ul style="margin: 15px 0; padding-left: 25px;">
            <li style="margin-bottom: 10px;">Использует <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">useAccordion({ exclusive: false })</code></li>
            <li style="margin-bottom: 10px;">Имеет массив панелей: <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">[{ id: 1, title: 'Панель 1', content: '...' }, ...]</code></li>
            <li style="margin-bottom: 10px;">Рендерит список <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">&lt;AccordionItem v-for="item in items" :item="item" :is-open="isOpen(item.id)" @toggle="toggle" /&gt;</code></li>
            <li style="margin-bottom: 10px;">Кнопки "Открыть все" и "Закрыть все" (если не <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">exclusive</code>)</li>
        </ul>
    </div>

    <div style="background: #fff; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h3 style="color: #35495e; margin-top: 0;">ТЗ на <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">AccordionItem.vue</code>:</h3>
        <ul style="margin: 15px 0; padding-left: 25px;">
            <li style="margin-bottom: 10px;">Принимает <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">props: { item: Object, isOpen: Boolean }</code></li>
            <li style="margin-bottom: 10px;">Рендерит:
                <ul style="margin-top: 10px; padding-left: 20px;">
                    <li style="margin-bottom: 8px;">Заголовок (клик — эмитит <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">toggle</code> с <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">item.id</code>)</li>
                    <li style="margin-bottom: 8px;">Контент (показывается через <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">v-if="isOpen"</code> или <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">v-show</code>)</li>
                </ul>
            </li>
            <li style="margin-bottom: 10px;">Опционально: добавь transition для плавного раскрытия</li>
        </ul>
    </div>

    <div style="background: #fff3cd; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ffc107;">
        <h3 style="color: #856404; margin-top: 0;">💡 Подсказка:</h3>
        <ul style="margin: 15px 0; padding-left: 25px;">
            <li style="margin-bottom: 10px;">Для хранения открытых id используй <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">ref(new Set())</code> или <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">ref([])</code>. Set удобнее для проверок <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">has()</code>.</li>
            <li style="margin-bottom: 10px;">В <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">toggle</code> для <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">exclusive</code> режима: сначала <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">openItems.value.clear()</code>, потом <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">openItems.value.add(id)</code>.</li>
            <li style="margin-bottom: 10px;">В родителе <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">isOpen(item.id)</code> — это функция, вызываемая в шаблоне. Vue автоматически пересчитает при изменении <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">openItems</code>.</li>
            <li style="margin-bottom: 10px;">Для анимации можно использовать <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">&lt;Transition&gt;</code> или просто CSS <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">max-height</code> transition.</li>
        </ul>
    </div>
  </div>
  <div class="container">

    <ul class="list">
      <AccordionItem @toggle="toggle" v-for="item in accordionItems" :item="item" :is-open="isOpen(item.id)" :key="item.id"/>
    </ul>

    <div class="buttons">
      <button @click="openAll">All to open</button>
      <button @click="closeAll">All to close</button>
    </div>

  </div>
</template>

<style scoped>
  .list {
    display: flex;
    flex-direction: column;
    max-width: 300px;
    gap: 20px;
  }
  .buttons {
    display: flex;
    gap: 30px;
  }
</style>