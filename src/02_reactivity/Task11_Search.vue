<script setup>
  import { ref } from 'vue'
  const source = ref("")

  import { useDebouncedValue } from './composables/useDebouncedValue';
  const debouncedValue = useDebouncedValue(source, 300)
</script>

<template>
  <div class="container">
    <h3 style="color: #047857; margin-top: 0; margin-bottom: 16px; font-size: 1.25rem;">
      🎯 Задание 11: <code style="background-color: #d1fae5; color: #065f46; padding: 2px 6px; border-radius: 4px; font-size: 0.9em; font-family: 'Courier New', Courier, monospace;">useDebouncedValue</code> (работа с watch)
    </h3>
    
    <p style="margin-bottom: 16px;"><strong>Суть:</strong> Композабл, который возвращает "задержанную" версию переданного значения. Полезно для поисковых полей, чтобы не спамить API при каждом нажатии клавиши.</p>
    
    <h4 style="color: #334155; margin-bottom: 8px; font-size: 1rem;">ТЗ на composable <code style="background-color: #f1f5f9; padding: 2px 4px; border-radius: 4px; font-family: monospace;">useDebouncedValue(source, delay = 300)</code>:</h4>
    <ul style="list-style-type: disc; padding-left: 20px; margin-bottom: 16px;">
      <li style="margin-bottom: 8px;">Принимает:
        <ul style="list-style-type: circle; padding-left: 20px; margin-top: 4px;">
          <li><code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">source</code> — реактивный ref или геттер-функцию (например, <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">() => searchQuery.value</code>).</li>
          <li><code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">delay</code> — задержка в мс (по умолчанию 300).</li>
        </ul>
      </li>
      <li style="margin-bottom: 8px;">Возвращает:
        <ul style="list-style-type: circle; padding-left: 20px; margin-top: 4px;">
          <li><code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">debouncedValue</code> — реактивный ref, который обновляется только через <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">delay</code> мс после последнего изменения <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">source</code>.</li>
        </ul>
      </li>
      <li style="margin-bottom: 8px;">Внутри:
        <ul style="list-style-type: circle; padding-left: 20px; margin-top: 4px;">
          <li>Использует <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">watch</code> на <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">source</code>.</li>
          <li>При каждом изменении — сбрасывает старый таймер и ставит новый <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">setTimeout</code>.</li>
          <li>Когда таймер срабатывает — обновляет <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">debouncedValue</code>.</li>
        </ul>
      </li>
      <li style="margin-bottom: 8px;"><strong>Важно:</strong> при размонтировании очищать таймер через <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">onUnmounted</code>.</li>
    </ul>

    <h4 style="color: #334155; margin-bottom: 8px; font-size: 1rem;">ТЗ на компонент-родитель <code style="background-color: #f1f5f9; padding: 2px 4px; border-radius: 4px; font-family: monospace;">ParentSearch.vue</code>:</h4>
    <ul style="list-style-type: disc; padding-left: 20px; margin-bottom: 16px;">
      <li style="margin-bottom: 8px;">Имеет <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">ref</code> для поискового запроса <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">search</code>.</li>
      <li style="margin-bottom: 8px;">Использует <code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">useDebouncedValue(() => search.value, 500)</code>.</li>
      <li style="margin-bottom: 8px;">В шаблоне:
        <ul style="list-style-type: circle; padding-left: 20px; margin-top: 4px;">
          <li><code style="background-color: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: monospace;">&lt;input v-model="search"&gt;</code> — пользователь вводит.</li>
          <li>Показывает "Исходное значение: { search }" (меняется мгновенно).</li>
          <li>Показывает "Отложенное значение: { debouncedValue }" (меняется с задержкой).</li>
        </ul>
      </li>
    </ul>

    <div style="background-color: #ecfdf5; border-left: 4px solid #10b981; padding: 16px; border-radius: 0 8px 8px 0; margin-top: 16px;">
      <strong style="color: #065f46;">💡 Подсказка от сеньора:</strong>
      <ul style="color: #064e3b; margin-top: 8px; margin-bottom: 0; padding-left: 20px;">
        <li style="margin-bottom: 4px;"><code style="background-color: #d1fae5; padding: 1px 3px; border-radius: 3px; font-family: monospace;">watch</code> принимает геттер <code style="background-color: #d1fae5; padding: 1px 3px; border-radius: 3px; font-family: monospace;">() => source.value</code> — это самый безопасный способ.</li>
        <li style="margin-bottom: 4px;">ID таймера храни в обычной переменной, не реактивной.</li>
        <li>Перед <code style="background-color: #d1fae5; padding: 1px 3px; border-radius: 3px; font-family: monospace;">setTimeout</code> всегда делай <code style="background-color: #d1fae5; padding: 1px 3px; border-radius: 3px; font-family: monospace;">clearTimeout</code> для предыдущего таймера.</li>
      </ul>
    </div>
  </div>
  <div class="container">
    <input type="text" v-model="source">

    <p>Исходное значение: {{ source }}</p>
    <p>Отложенное значение: {{ debouncedValue }}</p>
  </div>
</template>

<style lang="scss" scoped>

</style>