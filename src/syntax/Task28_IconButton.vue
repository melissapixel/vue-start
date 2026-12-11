<script setup>
  import IconButton from "../components/IconButton.vue"
</script>

<template>
  <div class="container">
    <h2>📝 Задание 28: Валидация с кастомным <code>validator</code></h2>

    <p><strong>Файл:</strong> <code>src/syntax/Task06_IconButton.vue</code></p>

    <h3>Задача:</h3>
    <p>Создай компонент кнопки с иконкой, который принимает:</p>
    <ul>
      <li><code>icon</code> (String, <strong>required</strong>) — название иконки</li>
      <li><code>label</code> (String, <strong>required</strong>) — текст кнопки</li>
      <li><code>color</code> (String, default: <code>'primary'</code>) — цвет кнопки</li>
      <li><code>disabled</code> (Boolean, default: <code>false</code>) — заблокирована ли кнопка</li>
    </ul>

    <h3>Требования:</h3>
    <ol>
      <li>
        Добавь <strong>кастомный валидатор</strong> для <code>color</code>,
        который разрешает только: <code>'primary'</code>, <code>'secondary'</code>,
        <code>'danger'</code>, <code>'success'</code>
      </li>
      <li>
        Добавь валидатор для <code>icon</code>, который проверяет,
        что иконка не пустая строка
      </li>
    </ol>

    <h3>В <code>App.vue</code> протестируй:</h3>
    <pre><code>&lt;Task06_IconButton icon="🔍" label="Поиск" color="primary" /&gt;
    &lt;Task06_IconButton icon="🗑️" label="Удалить" color="danger" /&gt;
    &lt;Task06_IconButton icon="✅" label="Готово" disabled /&gt;</code></pre>

    <h3>💡 Подсказка от Говарда:</h3>
    <p>
      Валидатор — это обычная функция, которая получает значение пропа и
      возвращает <code>true</code> (всё ок) или <code>false</code> (Vue покажет варнинг в консоли).
    </p>
    <pre><code>color: {
      type: String,
      default: 'primary',
      validator: (value) => ['primary', 'secondary', 'danger', 'success'].includes(value)
    }</code></pre>
  </div>
  <div class="container">
    <IconButton icon="🌸" label="Btn"/>
    <IconButton icon="✨" label="Button 2" disabled/>
  </div>
</template>

<style scoped>

</style>